import Link from "next/link";
import type { Metadata } from "next";
import { BlogPostSchema } from "../../components/StructuredData";

export const metadata: Metadata = {
  title: "We Rebuilt the Engine From Scratch: Introducing OAS",
  description:
    "Omniverse: Ascension no longer runs on a licensed third-party ruleset. We rebuilt the backend from the ground up as the Omniverse Ascension System (OAS) — a proprietary engine and ruleset built for AI-driven mobile play.",
  openGraph: {
    type: "article",
    publishedTime: "2026-03-31T00:00:00Z",
    modifiedTime: "2026-07-07T00:00:00Z",
    authors: ["Darin Oehlke"],
  },
};

const TAGS = [
  "#OAS",
  "#OmniverseAscension",
  "#gameEngine",
  "#TTRPG",
  "#devlog",
];

function BulletItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="text-gold font-bold flex-shrink-0 mt-0.5">✓</span>
      <span className="font-body text-silver/75 text-base leading-relaxed">
        {children}
      </span>
    </li>
  );
}

export default function BlogPostPage() {
  return (
    <div className="bg-marine-black min-h-screen">
      <BlogPostSchema
        title="We Rebuilt the Engine From Scratch: Introducing OAS"
        description="Omniverse: Ascension now runs on the Omniverse Ascension System (OAS) — a proprietary engine and ruleset we built from the ground up."
        publishedDate="2026-03-31"
        slug="building-the-oas-engine"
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
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-body text-xs text-silver/45 uppercase tracking-widest hover:text-gold transition-colors mb-10"
          >
            ← Back to The Briefing
          </Link>

          {/* Category + date */}
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-block bg-scarlet px-3 py-1 font-body text-[10px] font-bold uppercase tracking-widest text-white">
              Game Dev
            </span>
            <span className="font-body text-silver/35 text-xs uppercase tracking-wider">
              March 31, 2026 &nbsp;·&nbsp; 7 min read &nbsp;·&nbsp; Updated July 7, 2026
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl lg:text-6xl text-white tracking-wide leading-tight mb-5">
            WE REBUILT THE ENGINE FROM SCRATCH: INTRODUCING OAS
          </h1>

          {/* Subheadline */}
          <p className="font-body text-gold text-base italic">
            The Omniverse Ascension System — our own engine, our own rules.
          </p>
        </div>
      </section>

      {/* ─── ARTICLE BODY ─── */}
      <article className="max-w-3xl mx-auto px-4 py-16 space-y-12">

        {/* Intro section */}
        <div className="space-y-5">
          <p className="font-body text-silver/80 text-lg leading-relaxed">
            When we first set out to build OMNIVERSE: Ascension, we did what a
            lot of studios do — we started on someone else&apos;s foundation. A
            licensed, third-party tabletop ruleset. It was proven, it was
            beloved, and on paper it was the fast path to the deep, dice-real
            gameplay we wanted in your pocket.
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            It didn&apos;t work out that way. And the story of why is the story
            of how OMNIVERSE got dramatically better.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* Section 2 */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            THE SCAFFOLDING KEPT BREAKING
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            OMNIVERSE was never meant to be a straight port of an existing
            system. We had several hundred pages of custom homebrew lore,
            original world and campaign building, and dozens of fully fleshed
            original NPCs and villains — many of them characters we&apos;d played
            ourselves over the years.
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Every time we tried to append that homebrew and those campaign notes
            onto the borrowed framework, something else broke. The scaffolding
            simply wasn&apos;t built to carry the weight of what we were putting
            on it. We&apos;d fix one thing and two more would come loose.
          </p>
          <p className="font-heading text-2xl text-scarlet tracking-wide">
            Eventually we made the hard call: it wasn&apos;t going to happen.
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Walking away from a known, licensed system is not a decision you make
            lightly. But the honest truth was that fighting the framework was
            costing us more than building our own would — and it was capping how
            good the game could ever get.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* Section 3 */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            SO WE BUILT OUR OWN: THE OMNIVERSE ASCENSION SYSTEM
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            We rebuilt the entire backend of the game from scratch as the{" "}
            <span className="text-gold font-semibold">
              Omniverse Ascension System (OAS)
            </span>{" "}
            — a proprietary engine and ruleset that is entirely our own. No
            license. No borrowed scaffolding. Every mechanic designed from day
            one for how OMNIVERSE actually plays: AI-driven, mobile-first, and
            built to absorb all the homebrew depth we could throw at it.
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Starting fresh didn&apos;t just fix the breakage — it simplified
            everything. The rules now fit the game instead of the game
            contorting to fit the rules. The AI Game Master has a cleaner,
            purpose-built system to reason over. And we own every line of it.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* Section 4 */}
        <div className="space-y-6">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            WHAT OAS UNLOCKS
          </h2>
          <ul className="space-y-4">
            <BulletItem>
              A ruleset that fits the game — no more bending original content to
              survive a borrowed framework
            </BulletItem>
            <BulletItem>
              A cleaner foundation for the AI Game Master to reason over, session
              after session
            </BulletItem>
            <BulletItem>
              Full ownership — we control the rules, the roadmap, and every
              future update
            </BulletItem>
            <BulletItem>
              A reusable base engine we can layer future titles on top of —
              including Desolation
            </BulletItem>
            <BulletItem>
              Freedom to build mechanics that simply weren&apos;t possible on top
              of someone else&apos;s system
            </BulletItem>
          </ul>
        </div>

        <div className="border-t border-white/8" />

        {/* Section 5 */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            ONE ENGINE, MANY WORLDS
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            The biggest upside wasn&apos;t obvious until we were on the other
            side of the rebuild. OAS isn&apos;t just the engine for OMNIVERSE:
            Ascension — it&apos;s a base we can build every 1775 Gaming title on.
            Our second game,{" "}
            <Link
              href="/blog/desolation-world-awaits"
              className="text-gold font-semibold hover:text-gold/80 transition-colors"
            >
              Desolation
            </Link>
            , will run on that same foundation. Every improvement we make to OAS
            makes every game on it better.
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            The hard call turned out to be the right one. OMNIVERSE is better for
            it — and so is everything we ship next.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {TAGS.map((tag) => (
            <span
              key={tag}
              className="font-body text-xs text-gold border border-gold/30 bg-gold/10 px-3 py-1.5"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* CTA box */}
        <div className="border border-gold/30 bg-charcoal p-8 lg:p-10 text-center space-y-4">
          <p className="font-heading text-3xl lg:text-4xl text-white tracking-wide">
            WANT TO PLAY WHAT WE BUILT?
          </p>
          <p className="font-body text-silver/60 text-sm">
            Join the beta waitlist for Omniverse: Ascension
          </p>
          <Link
            href="/beta"
            className="inline-block mt-2 px-8 py-3 font-body font-semibold text-sm uppercase tracking-widest text-white bg-scarlet hover:bg-scarlet/80 transition-colors duration-300"
          >
            Join Beta
          </Link>
        </div>

        {/* Back link bottom */}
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
