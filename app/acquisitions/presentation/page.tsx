import { appsSectionMetadata } from "@/lib/apps-metadata";
import AppsSiteLayout from "@/app/apps-site/layout";
import PageContent from "@/app/apps-site/acquisitions/presentation/page";
export const metadata = appsSectionMetadata("/acquisitions/presentation");
export default function Page() {return <AppsSiteLayout><PageContent/></AppsSiteLayout>;}
