import Link from "next/link";
import type { Metadata } from "next";
import { BlogPostSchema } from "../../components/StructuredData";

export const metadata: Metadata = {
  title: "A World of Our Own: Introducing the Omniverse Ascension System",
  description:
    "OMNIVERSE: Ascension now runs entirely on the Omniverse Ascension System (OAS), our own original ruleset, and its scenes are set in the real world around you, powered by OpenStreetMap.",
  openGraph: {
    type: "article",
    publishedTime: "2026-11-30T00:00:00Z",
    authors: ["1775 Gaming"],
  },
};

const TAGS = [
  "#OAS",
  "#OmniverseAscension",
  "#TTRPG",
  "#OpenStreetMap",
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
        title="A World of Our Own: Introducing the Omniverse Ascension System"
        description="OMNIVERSE: Ascension now runs on the Omniverse Ascension System (OAS), our own original ruleset, in a real-world setting powered by OpenStreetMap."
        publishedDate="2026-11-30"
        slug="a-world-of-our-own"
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
              Game Announcement
            </span>
            <span className="font-body text-silver/35 text-xs uppercase tracking-wider">
              November 30, 2026 &nbsp;·&nbsp; 4 min read
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl lg:text-6xl text-white tracking-wide leading-tight mb-5">
            A WORLD OF OUR OWN: INTRODUCING THE OMNIVERSE ASCENSION SYSTEM
          </h1>

          {/* Subheadline */}
          <p className="font-body text-gold text-base italic">
            Every hero needs an origin. Today, so does our game.
          </p>
        </div>
      </section>

      {/* ─── ARTICLE BODY ─── */}
      <article className="max-w-3xl mx-auto px-4 py-16 space-y-12">

        {/* Intro */}
        <div className="space-y-5">
          <p className="font-body text-silver/80 text-lg leading-relaxed">
            OMNIVERSE: Ascension now runs entirely on the{" "}
            <span className="text-gold font-semibold">
              Omniverse Ascension System (OAS)
            </span>{" "}
            — a tabletop-style superhero engine built from the ground up by the
            1775 Gaming development team. Every ability, talent, manifestation,
            and rule in the game is now our own original work, designed
            specifically for a living, AI-narrated world that you carry in your
            pocket.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* What's changing */}
        <div className="space-y-6">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            WHAT&apos;S CHANGING
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            For players at the table, the game you love plays the same. Under
            the hood, it&apos;s all new:
          </p>
          <ul className="space-y-4">
            <BulletItem>
              <span className="text-white font-semibold">An original ruleset.</span>{" "}
              Characters are still defined by eight core abilities, a full skill
              list, combat-ready defenses, and a deep catalog of powers — but the
              system tying them together is entirely ours. Advantages are now{" "}
              <span className="text-gold">Talents</span>. Powers are{" "}
              <span className="text-gold">Manifestations</span>. Character
              drawbacks are <span className="text-gold">Entanglements</span>.
              Same depth, our own voice.
            </BulletItem>
            <BulletItem>
              <span className="text-white font-semibold">A rules reference you can trust.</span>{" "}
              The in-app Powers Reference now reflects OAS directly, so what you
              read is what the Game Master runs.
            </BulletItem>
            <BulletItem>
              <span className="text-white font-semibold">A cleaner legal foundation.</span>{" "}
              OMNIVERSE: Ascension and the Omniverse Ascension System are
              original works of 1775 Gaming, full stop.
            </BulletItem>
          </ul>
        </div>

        <div className="border-t border-white/8" />

        {/* Your city is the setting */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            YOUR CITY IS THE SETTING
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Here&apos;s the part we&apos;re most excited about:{" "}
            <span className="text-white font-semibold">
              OMNIVERSE: Ascension is set in the real world — your real world.
            </span>
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Powered by OpenStreetMap, the game now grounds its scenes in actual
            geography. When you start an encounter, the Game Master can pull the
            real neighborhood you&apos;re standing in and the real landmarks
            around you, and weave them into the story. The museum down the
            street, the park on the corner, the transit station you pass every
            day — those are your battlefields now.
          </p>
          <p className="font-heading text-2xl text-scarlet tracking-wide">
            No invented stand-in cities. No generic &ldquo;Downtown.&rdquo;
          </p>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Just the world outside your window, turned into a stage for your
            hero.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* Why we did it */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            WHY WE DID IT
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Building our own system means we control our own destiny. We can
            tune the rules for the way people actually play OMNIVERSE — fast,
            mobile, and narrated by AI — instead of bending a system designed
            for a different table. And anchoring the world to real maps makes
            every session feel personal in a way a fictional city never could.
          </p>
        </div>

        <div className="border-t border-white/8" />

        {/* What you need to do */}
        <div className="space-y-5">
          <h2 className="font-heading text-3xl text-white tracking-wide">
            WHAT YOU NEED TO DO
          </h2>
          <p className="font-body text-silver/75 text-base leading-relaxed">
            Nothing. Your heroes, campaigns, and progress carry over seamlessly.
            The next time you open the app, you&apos;re already playing OAS — in
            a world that looks a lot like home.
          </p>
          <p className="font-heading text-2xl text-gold tracking-wide">
            The multiverse is real now. Go claim your corner of it.
          </p>
          <p className="font-body text-silver/50 text-sm italic">
            — The 1775 Gaming Team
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
            READY TO CLAIM YOUR CORNER?
          </p>
          <p className="font-body text-silver/60 text-sm">
            Join the beta waitlist for OMNIVERSE: Ascension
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
