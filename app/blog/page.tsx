import { pageMetadata } from "@/lib/agency";
import { getBlogPosts } from "@/lib/blog";
import { PageShell, PageHero, ContactBlock } from "@/components/studio/Shared";
import JournalDirectory from "@/components/studio/JournalDirectory";
export const metadata = pageMetadata(
  "/blog",
  "Studio journal on software, web design and iOS",
  "Read the Nanhu Interactive archive on software engineering, website performance and native iOS development, including Swift, SwiftUI and Apple frameworks.",
);
export default function JournalPage() { const posts = getBlogPosts().map(({ content: _content, ...post }) => post); return <PageShell><PageHero eyebrow="NOTES FROM THE STUDIO" title="Thinking out loud." accent="Building with intention." description="Ideas, observations, and practical perspectives on design, development, and the details that make a difference."/><JournalDirectory posts={posts}/><ContactBlock/></PageShell>; }
