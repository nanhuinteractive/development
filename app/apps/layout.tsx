import { appsSectionMetadata } from "@/lib/apps-metadata";

export const metadata = appsSectionMetadata("/");

export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
