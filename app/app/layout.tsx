import { appsSectionMetadata } from "@/lib/apps-metadata";

export const metadata = appsSectionMetadata("/showcase");

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
