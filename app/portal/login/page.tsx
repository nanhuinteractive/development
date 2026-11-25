import LoginPage from "@/app/login/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Login | Nanhu Interactive Portal",
  description: "Sign in with Google or Email to access your private client project dashboard.",
  alternates: {
    canonical: "https://nanhuinteractive.dev/portal/login",
  },
};

export default function PortalLoginPage() {
  return <LoginPage />;
}
