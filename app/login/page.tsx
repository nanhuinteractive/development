"use client";

import { useRouter } from "next/navigation";
import PortalLogin, { AuthenticatedUser } from "@/components/portal/PortalLogin";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (user: AuthenticatedUser) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("nanhu_portal_user", JSON.stringify(user));
    }
    router.push("/portal");
  };

  return <PortalLogin onLogin={handleLogin} />;
}
