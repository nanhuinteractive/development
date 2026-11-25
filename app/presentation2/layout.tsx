import { appsSectionMetadata } from "@/lib/apps-metadata";

export const metadata = appsSectionMetadata("/acquisitions/presentation-v2");

export default function Presentation2Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
