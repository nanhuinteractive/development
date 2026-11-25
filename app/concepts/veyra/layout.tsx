import { conceptMetadata } from "@/lib/concept-metadata";

export const metadata = conceptMetadata("veyra");

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
