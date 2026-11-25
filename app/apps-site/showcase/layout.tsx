import { appsSectionMetadata } from "@/lib/apps-metadata";

export const metadata = appsSectionMetadata("/showcase");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
