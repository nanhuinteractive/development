import AppsSiteLayout from "@/app/apps-site/layout";
import PageContent from "@/app/apps-site/app/[slug]/page";
export { generateMetadata, generateStaticParams } from "@/app/apps-site/app/[slug]/page";
export default async function Page(props: {params: Promise<{slug: string}>}) {return <AppsSiteLayout><PageContent {...props}/></AppsSiteLayout>;}
