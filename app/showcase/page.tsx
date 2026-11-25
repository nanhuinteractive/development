import { appsSectionMetadata } from "@/lib/apps-metadata";
import AppsSiteLayout from "@/app/apps-site/layout";
import PageContent from "@/app/apps-site/showcase/page";
export const metadata = appsSectionMetadata("/showcase");
export default function Page() {return <AppsSiteLayout><PageContent/></AppsSiteLayout>;}
