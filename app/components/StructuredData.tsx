export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "1775 Gaming LLC",
    url: "https://www.1775gaming.com",
    logo: "https://www.1775gaming.com/images/Logo_no_ega.png",
    description:
      "Disabled Veteran-owned independent mobile game studio specializing in AI-powered gaming, augmented reality, and health integration.",
    founder: {
      "@type": "Person",
      name: "Darin Oehlke",
    },
    foundingLocation: {
      "@type": "Place",
      name: "Weatherby Lake, Missouri, USA",
    },
    knowsAbout: [
      "Mobile Gaming",
      "Artificial Intelligence",
      "Augmented Reality",
      "Health Gamification",
      "Tabletop RPG",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function VideoGameSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Omniverse: Ascension",
    description:
      "A mobile superhero RPG built on the Omniverse Ascension System, 1775 Gaming's own original tabletop-style ruleset. An AI Game Master runs your story on the real streets around you, and your real-world steps and workouts power your hero.",
    genre: ["RPG", "Action", "Adventure", "Superhero"],
    gamePlatform: ["iOS", "Android"],
    operatingSystem: ["iOS", "Android"],
    applicationCategory: "Game",
    publisher: {
      "@type": "Organization",
      name: "1775 Gaming LLC",
      url: "https://www.1775gaming.com",
    },
    author: {
      "@type": "Person",
      name: "Darin Oehlke",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description:
        "Free to play with optional subscription tiers: Starter, Hero, Legend and Founder. No ads.",
    },
    featureList: [
      "AI Game Master",
      "Augmented Reality Combat",
      "Health and Fitness Integration",
      "Omniverse Ascension System, an original superhero ruleset",
      "AI-generated hero portraits",
      "Persistent narrative consequences",
      "Real-world geolocation integration",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function DesolationGameSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Desolation",
    description:
      "A post-apocalyptic survival game where your choices matter. Lead your village through the wastes, forge alliances, or build an empire. In development.",
    genre: ["Survival", "Strategy", "Post-Apocalyptic"],
    gamePlatform: ["PC", "Console"],
    playMode: "SinglePlayer",
    applicationCategory: "Game",
    url: "https://www.1775gaming.com/games/desolation",
    publisher: {
      "@type": "Organization",
      name: "1775 Gaming LLC",
      url: "https://www.1775gaming.com",
    },
    author: {
      "@type": "Person",
      name: "Darin Oehlke",
    },
    featureList: [
      "Village management where your choices reshape settlements",
      "Multiple paths to victory: diplomacy, trade, exploration or conquest",
      "Faction reputation and lasting consequences",
      "AI-driven NPCs with their own motivations",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostSchema({
  title,
  description,
  publishedDate,
  slug,
}: {
  title: string;
  description: string;
  publishedDate: string;
  slug: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description,
    datePublished: publishedDate,
    author: {
      "@type": "Person",
      name: "Darin Oehlke",
    },
    publisher: {
      "@type": "Organization",
      name: "1775 Gaming LLC",
      logo: {
        "@type": "ImageObject",
        url: "https://www.1775gaming.com/images/Logo_no_ega.png",
      },
    },
    url: `https://www.1775gaming.com/blog/${slug}`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.1775gaming.com/blog/${slug}`,
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
