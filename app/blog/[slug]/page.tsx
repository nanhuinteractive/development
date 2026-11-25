import { pageMetadata } from "@/lib/agency";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/blog";
import { PageShell, ContactBlock } from "@/components/studio/Shared";
export async function generateStaticParams() { return getBlogPosts().map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();
  return pageMetadata("/blog/" + slug, post.title, post.summary, "article");
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getBlogPostBySlug(slug); if (!post) notFound();
  const html = await marked.parse(post.content);
  return <PageShell><article className="n-article"><Link className="n-text-link" href="/blog">All journal articles</Link><header><span className="n-eyebrow">{post.category}</span><h1>{post.title}</h1><p>{post.summary}</p><div className="n-article-meta"><span>By {post.author}</span><span>{post.date}</span><span>{post.readingTime}</span></div></header><div className="n-prose" dangerouslySetInnerHTML={{ __html: html }}/><Link className="n-text-link" href="/blog">Continue exploring the journal</Link></article><ContactBlock/></PageShell>;
}
