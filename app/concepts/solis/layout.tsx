import { conceptMetadata } from "@/lib/concept-metadata";

export const metadata = conceptMetadata("solis");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
