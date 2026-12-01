import BlogIndex, { type Post } from "./BlogIndex";
import { CATEGORY_STYLE, getBriefingPosts } from "@/lib/briefing-posts";

// Re-check Supabase for newly published Super Agent posts every 5 minutes.
export const revalidate = 300;

export default async function BlogPage() {
  const posts = await getBriefingPosts();
  const extraPosts: Post[] = posts.map((p) => ({
    slug: p.slug,
    category: p.category,
    date: p.date,
    readTime: p.readTime,
    title: p.title,
    excerpt: p.excerpt,
    ...CATEGORY_STYLE[p.category],
    published: true,
  }));
  return <BlogIndex extraPosts={extraPosts} />;
}
