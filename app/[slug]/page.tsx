import AppsSiteLayout from "@/app/apps-site/layout";
import PageContent from "@/app/apps-site/app/[slug]/page";
import { findProject } from "@/lib/catalog";
import { redirect } from "next/navigation";

export { generateMetadata, generateStaticParams } from "@/app/apps-site/app/[slug]/page";
export default async function Page(props: {params: Promise<{slug: string}>}) {
  const { slug } = await props.params;
  if (findProject(slug)) {
    redirect(`/portfolio/${slug}`);
  }
  return <AppsSiteLayout><PageContent {...props}/></AppsSiteLayout>;
}
