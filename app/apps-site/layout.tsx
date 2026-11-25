import { appsSectionMetadata } from "@/lib/apps-metadata";
import AppsHeader from "@/components/apps/AppsHeader";
import AppsFooter from "@/components/apps/AppsFooter";

export const metadata = appsSectionMetadata("/");

export default function AppsSiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="n-apps-theme min-h-screen flex flex-col bg-white text-slate-900 selection:bg-slate-900 selection:text-white antialiased">
      <AppsHeader />
      <main id="main-content" className="flex-1">{children}</main>
      <AppsFooter />
    </div>
  );
}
