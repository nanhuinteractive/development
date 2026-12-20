import { notFound } from "next/navigation";
import { collections } from "../../catalog";
import CollectionPage from "../collection-page";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return collections.map(({ slug }) => ({ slug }));
}

async function getCollection({ params }: Props) {
  const { slug } = await params;
  return collections.find((group) => group.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const category = await getCollection(props);
  return { title: category.name, description: category.description };
}

export default async function Page(props: Props) {
  return <CollectionPage category={await getCollection(props)} />;
}
