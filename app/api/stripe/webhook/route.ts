import { NextResponse } from "next/server";
import { headers } from "next/headers";
import Stripe from "stripe";
import { createAdminClient } from "@/lib/supabase/admin";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripeWebhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: "2025-02-24.acacia" as Stripe.LatestApiVersion,
    })
  : null;

export async function POST(req: Request) {
  if (!stripe || !stripeWebhookSecret) {
    console.warn("[Stripe Webhook] Stripe not fully configured in environment.");
    return NextResponse.json({ received: true, simulated: true });
  }

  const body = await req.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing stripe-signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, stripeWebhookSecret);
  } catch (err) {
    console.error("[Stripe Webhook Verification Failed]", err);
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
  }

  const supabase = createAdminClient() as any;

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const clientId = session.client_reference_id || session.metadata?.client_id;
        const projectId = session.metadata?.project_id;
        const amount = (session.amount_total || 0) / 100;
        const currency = session.currency?.toUpperCase() || "USD";

        if (clientId) {
          await supabase.from("payments").upsert(
            {
              client_id: clientId,
              project_id: projectId || null,
              stripe_checkout_session_id: session.id,
              stripe_customer_id: typeof session.customer === "string" ? session.customer : null,
              stripe_payment_intent_id: typeof session.payment_intent === "string" ? session.payment_intent : null,
              amount,
              currency,
              status: "paid",
              payment_type: (session.metadata?.payment_type as any) || "milestone",
              paid_at: new Date().toISOString(),
            },
            { onConflict: "stripe_checkout_session_id" }
          );

          // Update amount_paid on project if linked
          if (projectId) {
            const { data: proj } = await supabase.from("projects").select("amount_paid").eq("id", projectId).single();
            if (proj) {
              await supabase
                .from("projects")
                .update({ amount_paid: Number(proj.amount_paid || 0) + amount })
                .eq("id", projectId);
            }
          }
        }
        break;
      }

      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const amount = paymentIntent.amount / 100;

        await supabase
          .from("payments")
          .update({
            status: "paid",
            paid_at: new Date().toISOString(),
          })
          .eq("stripe_payment_intent_id", paymentIntent.id);
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        await supabase
          .from("payments")
          .update({ status: "failed" })
          .eq("stripe_payment_intent_id", paymentIntent.id);
        break;
      }

      case "invoice.paid": {
        const invoice = event.data.object as Stripe.Invoice;
        const amount = (invoice.amount_paid || 0) / 100;

        if (invoice.customer) {
          const customerId = typeof invoice.customer === "string" ? invoice.customer : invoice.customer.id;
          const { data: client } = await supabase
            .from("clients")
            .select("id")
            .eq("stripe_customer_id", customerId)
            .single();

          if (client) {
            await supabase.from("payments").upsert(
              {
                client_id: client.id,
                stripe_invoice_id: invoice.id,
                stripe_customer_id: customerId,
                amount,
                currency: invoice.currency.toUpperCase(),
                status: "paid",
                payment_type: (invoice as any).subscription ? "care_plan" : "milestone",
                paid_at: new Date().toISOString(),
              },
              { onConflict: "stripe_invoice_id" }
            );
          }
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = typeof subscription.customer === "string" ? subscription.customer : subscription.customer.id;

        const { data: client } = await supabase
          .from("clients")
          .select("id")
          .eq("stripe_customer_id", customerId)
          .single();

        if (client) {
          const statusMap: Record<string, "active" | "trial" | "past_due" | "cancelled"> = {
            active: "active",
            trialing: "trial",
            past_due: "past_due",
            canceled: "cancelled",
            unpaid: "past_due",
          };

          await supabase.from("care_plans").upsert(
            {
              client_id: client.id,
              stripe_subscription_id: subscription.id,
              plan_name: subscription.items.data[0]?.price.nickname || "Growth Maintenance Care Plan",
              monthly_price: ((subscription.items.data[0]?.price.unit_amount || 0) / 100),
              currency: subscription.currency.toUpperCase(),
              status: statusMap[subscription.status] || "active",
            },
            { onConflict: "stripe_subscription_id" }
          );
        }
        break;
      }

      default:
        console.log(`[Stripe Webhook Unhandled Event] ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[Stripe Webhook Processing Error]", error);
    return NextResponse.json({ error: "Webhook processing error" }, { status: 500 });
  }
}
