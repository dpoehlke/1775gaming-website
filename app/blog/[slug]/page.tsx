import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogPostSchema } from "../../components/StructuredData";
import { getBriefingPost } from "@/lib/briefing-posts";
import Markdown from "./Markdown";

// Posts published by the Super Agent pipeline. Hand-written posts have their own
// folders under app/blog/ and always take precedence over this route.
// New slugs render on first request and are then cached for 5 minutes.
export const revalidate = 300;
export const dynamicParams = true;
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBriefingPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    keywords: post.keywords,
    alternates: { canonical: `https://www.1775gaming.com/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.seoTitle,
      description: post.seoDescription,
      url: `https://www.1775gaming.com/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      authors: ["1775 Gaming"],
    },
  };
}

export default async function BriefingPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBriefingPost(slug);
  if (!post) notFound();

  return (
    <div className="bg-marine-black min-h-screen">
      <BlogPostSchema
        title={post.title}
        description={post.seoDescription}
        publishedDate={post.publishedAt.slice(0, 10)}
        slug={post.slug}
      />

      {/* ─── HERO ─── */}
      <section className="relative py-24 px-4 border-b border-white/8 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(204,0,0,0.13) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-body text-xs text-silver/45 uppercase tracking-widest hover:text-gold transition-colors mb-10"
          >
            ← Back to The Briefing
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block bg-scarlet px-3 py-1 font-body text-[10px] font-bold uppercase tracking-widest text-white">
              {post.category}
            </span>
            <span className="font-body text-silver/35 text-xs uppercase tracking-wider">
              {post.date} &nbsp;·&nbsp; {post.readTime}
            </span>
          </div>

          <h1 className="font-heading text-4xl lg:text-6xl text-white tracking-wide leading-tight mb-5">
            {post.title.toUpperCase()}
          </h1>

          {post.excerpt && (
            <p className="font-body text-gold text-base italic">{post.excerpt}</p>
          )}
        </div>
      </section>

      {/* ─── ARTICLE BODY ─── */}
      <article className="max-w-3xl mx-auto px-4 py-16 space-y-12">
        <Markdown source={post.body} />

        {post.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {post.hashtags.map((tag) => (
              <span
                key={tag}
                className="font-body text-xs text-gold border border-gold/30 bg-gold/10 px-3 py-1.5"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA box */}
        <div className="border border-gold/30 bg-charcoal p-8 lg:p-10 text-center space-y-4">
          <p className="font-heading text-3xl lg:text-4xl text-white tracking-wide">
            JOIN THE GAMING CORPS
          </p>
          <p className="font-body text-silver/60 text-sm">
            Join the beta waitlist for OMNIVERSE: Ascension
          </p>
          <Link
            href="/beta"
            className="inline-block mt-2 px-8 py-3 font-body font-semibold text-sm uppercase tracking-widest text-white bg-scarlet hover:bg-scarlet/80 transition-colors duration-300"
          >
            Join the Corps →
          </Link>
        </div>

        <div className="pt-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-body text-xs text-silver/45 uppercase tracking-widest hover:text-gold transition-colors"
          >
            ← Back to The Briefing
          </Link>
        </div>
      </article>
    </div>
  );
}
