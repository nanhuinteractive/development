import { appsSectionMetadata } from "@/lib/apps-metadata";

export const metadata = appsSectionMetadata("/acquisitions");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
