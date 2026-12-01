/**
 * Blog posts written by the Super Agent content pipeline.
 *
 * Approved blog drafts live in the OMNIVERSE project's `superagent_content`
 * table (platform = 'blog'). The Publish Agent marks them `published` once
 * they are approved in Telegram; this module reads those rows for The Briefing.
 *
 * Server-only: uses the OMNIVERSE service-role key, so never import it from a
 * client component. Every function returns empty results instead of throwing,
 * so a missing env var or a Supabase hiccup never takes the blog down.
 */

export const BRIEFING_CATEGORIES = [
  "GAME ANNOUNCEMENT",
  "GAME DEV",
  "AR / AI TECH",
  "HEALTH GAMING",
  "COMPANY NEWS",
  "BETA UPDATES",
] as const;

export type BriefingCategory = (typeof BRIEFING_CATEGORIES)[number];

export interface BriefingPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: BriefingCategory;
  readTime: string;
  publishedAt: string; // ISO timestamp
  date: string; // e.g. "December 1, 2026"
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  hashtags: string[];
}

/** Card colors per category, matching the hand-written posts on /blog. */
export const CATEGORY_STYLE: Record<BriefingCategory, { gradient: string; accentColor: string }> = {
  "GAME ANNOUNCEMENT": { gradient: "from-scarlet/25 via-scarlet/8 to-transparent", accentColor: "text-scarlet" },
  "GAME DEV": { gradient: "from-rose-700/25 via-rose-700/8 to-transparent", accentColor: "text-rose-400" },
  "AR / AI TECH": { gradient: "from-blue-700/25 via-blue-700/8 to-transparent", accentColor: "text-blue-400" },
  "HEALTH GAMING": { gradient: "from-emerald-700/25 via-emerald-700/8 to-transparent", accentColor: "text-emerald-400" },
  "COMPANY NEWS": { gradient: "from-gold/25 via-gold/8 to-transparent", accentColor: "text-gold" },
  "BETA UPDATES": { gradient: "from-purple-700/25 via-purple-700/8 to-transparent", accentColor: "text-purple-400" },
};

/** How often (seconds) the blog re-checks Supabase for newly published posts. */
export const BRIEFING_REVALIDATE_SECONDS = 300;

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const COLUMNS =
  "slug,title,excerpt,body,json_ld,seo_title,seo_description,keywords,hashtags,published_at";

interface Row {
  slug: string | null;
  title: string | null;
  excerpt: string | null;
  body: string | null;
  json_ld: { category?: string; read_time?: string } | null;
  seo_title: string | null;
  seo_description: string | null;
  keywords: string[] | null;
  hashtags: string[] | null;
  published_at: string | null;
}

async function query(params: string): Promise<Row[]> {
  const url = process.env.OMNIVERSE_SUPABASE_URL;
  const key = process.env.OMNIVERSE_SERVICE_ROLE_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(`${url}/rest/v1/superagent_content?${params}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: BRIEFING_REVALIDATE_SECONDS, tags: ["briefing"] },
    });
    if (!res.ok) {
      console.error("[briefing-posts] Supabase returned", res.status);
      return [];
    }
    return (await res.json()) as Row[];
  } catch (err) {
    console.error("[briefing-posts] fetch failed", err);
    return [];
  }
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Chicago",
  });
}

function toPost(r: Row): BriefingPost | null {
  if (!r.slug || !SLUG_RE.test(r.slug) || !r.title || !r.body || !r.published_at) return null;
  const rawCategory = String(r.json_ld?.category || "").toUpperCase();
  const category = (BRIEFING_CATEGORIES as readonly string[]).includes(rawCategory)
    ? (rawCategory as BriefingCategory)
    : "GAME DEV";
  const words = r.body.split(/\s+/).filter(Boolean).length;
  const readTime = r.json_ld?.read_time || `${Math.max(1, Math.round(words / 220))} min read`;
  const excerpt = r.excerpt || r.seo_description || "";
  return {
    slug: r.slug,
    title: r.title,
    excerpt,
    body: r.body,
    category,
    readTime,
    publishedAt: r.published_at,
    date: formatDate(r.published_at),
    seoTitle: r.seo_title || r.title,
    seoDescription: r.seo_description || excerpt,
    keywords: r.keywords || [],
    hashtags: (r.hashtags || []).map((h) => String(h).replace(/^#/, "")).filter(Boolean),
  };
}

/** Newest first. */
export async function getBriefingPosts(limit = 50): Promise<BriefingPost[]> {
  const rows = await query(
    `select=${COLUMNS}&platform=eq.blog&status=eq.published&slug=not.is.null&order=published_at.desc&limit=${limit}`
  );
  return rows.map(toPost).filter((p): p is BriefingPost => p !== null);
}

export async function getBriefingPost(slug: string): Promise<BriefingPost | null> {
  if (!SLUG_RE.test(slug)) return null;
  const rows = await query(
    `select=${COLUMNS}&platform=eq.blog&status=eq.published&slug=eq.${slug}&order=published_at.desc&limit=1`
  );
  return rows.length ? toPost(rows[0]) : null;
}
