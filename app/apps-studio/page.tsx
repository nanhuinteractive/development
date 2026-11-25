import { appsSectionMetadata } from "@/lib/apps-metadata";
import AppsSiteLayout from "@/app/apps-site/layout";
import PageContent from "@/app/apps-site/page";
export const metadata = appsSectionMetadata("/");
export default function Page() {return <AppsSiteLayout><PageContent/></AppsSiteLayout>;}
