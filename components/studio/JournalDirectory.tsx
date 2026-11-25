"use client";
import { useState } from "react";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
export default function JournalDirectory({ posts }: { posts: Omit<BlogPost, "content">[] }) {
  const [category, setCategory] = useState("All articles");
  const [search, setSearch] = useState("");
  const categories = ["All articles", ...new Set(posts.map(p => p.category))];
  const visible = posts.filter(p => (category === "All articles" || p.category === category) && `${p.title} ${p.summary}`.toLowerCase().includes(search.toLowerCase()));
  return <section className="n-wrap n-journal-list"><div className="n-field" style={{ maxWidth: 420, marginTop: 35 }}><label htmlFor="journal-search">Find an article</label><input id="journal-search" type="search" value={search} placeholder="Search design, development, and more" onChange={e=>setSearch(e.target.value)}/></div><div className="n-filter-bar" aria-label="Filter journal articles">{categories.map(c=><button aria-pressed={category===c} onClick={()=>setCategory(c)} key={c}>{c}</button>)}</div><p className="n-work-count" role="status">{visible.length} {visible.length===1 ? "article" : "articles"}</p>{visible.map(post=><article className="n-journal-card" key={post.slug}><div><span className="n-eyebrow">{post.category}</span><span className="n-journal-date">{post.date} · {post.readingTime}</span></div><div><h2><Link href={`/blog/${post.slug}`}>{post.title}</Link></h2><p>{post.summary}</p></div><Link className="n-text-link" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>Read article</Link></article>)}{!visible.length && <div style={{ padding: "35px 0" }}><h2>No matches yet.</h2><p style={{ margin: "20px 0" }}>Try a different phrase or explore all articles.</p><button className="n-btn n-btn-outline" onClick={()=>{setSearch("");setCategory("All articles");}}>Reset filters</button></div>}</section>;
}
