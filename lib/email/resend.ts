import { Resend } from "resend";

const resendApiKey = process.env.RESEND_API_KEY;
const emailFrom = process.env.EMAIL_FROM || "Nanhu Interactive <portal@nanhuinteractive.dev>";

export const resend = resendApiKey ? new Resend(resendApiKey) : null;

interface SendEmailParams {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendPortalEmail({ to, subject, html, replyTo }: SendEmailParams) {
  if (!resend) {
    console.log(`[Email Mock Dispatch] To: ${to} | Subject: ${subject}`);
    return { success: true, mocked: true };
  }

  try {
    const data = await resend.emails.send({
      from: emailFrom,
      to,
      subject,
      html,
      replyTo: replyTo || "hello@nanhuinteractive.dev",
    });
    return { success: true, data };
  } catch (error) {
    console.error("[Resend Email Error]", error);
    return { success: false, error };
  }
}

// -----------------------------------------------------------------------------
// Transactional Email HTML Templates
// -----------------------------------------------------------------------------

export function renderWorkspaceInviteEmail({
  clientName,
  companyName,
  inviteLink,
}: {
  clientName: string;
  companyName: string;
  inviteLink: string;
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #fffdf8; margin: 0; padding: 40px 20px; color: #0a1020; }
    .card { max-width: 540px; margin: 0 auto; background: #ffffff; border: 1px solid rgba(10,16,32,0.1); border-radius: 20px; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); }
    .logo { font-size: 14px; font-weight: 800; letter-spacing: -0.02em; color: #0a1020; text-transform: uppercase; margin-bottom: 24px; }
    h1 { font-size: 24px; font-weight: 700; line-height: 1.3; margin: 0 0 16px; color: #0a1020; }
    p { font-size: 14px; line-height: 1.6; color: #555f71; margin: 0 0 20px; }
    .btn { display: inline-block; background-color: #0a1020; color: #ffffff !important; text-decoration: none; padding: 14px 28px; border-radius: 12px; font-weight: 700; font-size: 14px; margin: 20px 0; }
    .footer { font-size: 12px; color: #8892a0; margin-top: 32px; border-top: 1px solid rgba(10,16,32,0.08); padding-top: 20px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="logo">Nanhu Interactive · Client Portal</div>
    <h1>Welcome to your private workspace, ${clientName}.</h1>
    <p>We've provisioned a dedicated digital workspace for <strong>${companyName}</strong>. You can now inspect sprint milestones, review staging builds, submit structured feedback, and access deliverables.</p>
    <a href="${inviteLink}" class="btn">Access Client Workspace →</a>
    <p style="font-size: 12px; color: #8892a0;">If you didn't expect this invitation, you can safely ignore this email.</p>
    <div class="footer">
      © ${new Date().getFullYear()} Nanhu Interactive LLC · 100/100 Web Engineering
    </div>
  </div>
</body>
</html>
  `;
}

export function renderRevisionStatusEmail({
  clientName,
  revisionTitle,
  status,
  projectUrl,
}: {
  clientName: string;
  revisionTitle: string;
  status: string;
  projectUrl: string;
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #fffdf8; margin: 0; padding: 40px 20px; color: #0a1020; }
    .card { max-width: 540px; margin: 0 auto; background: #ffffff; border: 1px solid rgba(10,16,32,0.1); border-radius: 20px; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.04); }
    h1 { font-size: 20px; font-weight: 700; margin: 0 0 16px; color: #0a1020; }
    p { font-size: 14px; line-height: 1.6; color: #555f71; margin: 0 0 20px; }
    .badge { display: inline-block; background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-weight: 700; font-size: 12px; }
    .btn { display: inline-block; background-color: #0a1020; color: #ffffff !important; text-decoration: none; padding: 12px 24px; border-radius: 12px; font-weight: 700; font-size: 13px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Revision Status Update</h1>
    <p>Hi ${clientName}, your change request <strong>"${revisionTitle}"</strong> has been updated to:</p>
    <p><span class="badge">${status.toUpperCase()}</span></p>
    <a href="${projectUrl}" class="btn">View in Portal →</a>
  </div>
</body>
</html>
  `;
}
