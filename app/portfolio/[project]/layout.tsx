import { notFound } from "next/navigation";
import { findProject, projects } from "@/lib/catalog";
import { ProjectLayout } from "@/components/ProjectLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ project: p.slug }));
}

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ project: string }>;
  children: React.ReactNode;
}) {
  const p = findProject((await params).project);
  if (!p) notFound();
  return <ProjectLayout project={p}>{children}</ProjectLayout>;
}
