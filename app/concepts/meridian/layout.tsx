import { conceptMetadata } from "@/lib/concept-metadata";

export const metadata = conceptMetadata("meridian");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
