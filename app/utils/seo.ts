import type { Metadata, MetadataRoute } from "next";
import type { GameEntry } from "@/app/games/interfaces/GamesTypes";

/** Production address; canonical links, the sitemap, and share images use it. */
export const siteUrl = "https://rocky-c-personal.vercel.app";
export const siteName = "Rocky.C";
export const siteTitle = "Rocky.C – Free Browser Mini Games";
export const siteDescription =
  "Play free mini-games in your browser, with nothing to download. Built by Rocky.C, a software engineer trying out strategy, survival, tower defense and timing ideas.";

export const shareImageSize = { width: 1200, height: 630 };
/** Share image name for pages that are not a game. */
export const siteShareImage = "site";

const author = { "@type": "Person", name: siteName, url: `${siteUrl}/about` };

export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;

/** Last part of a game's link: "/games/tower-stack" becomes "tower-stack". */
export const gameSlug = (href: string) => href.split("/").at(-1) ?? "";

type PageSeo = {
  /** The root layout adds the site name; leave out to use the site title. */
  title?: string;
  description: string;
  path: string;
  /** Name of an image served by /og/[slug]. */
  shareImage?: string;
  shareImageAlt?: string;
};

/** Title, description, canonical link, and social card for one page. */
export function pageMetadata({
  title,
  description,
  path,
  shareImage = siteShareImage,
  shareImageAlt = siteTitle,
}: PageSeo): Metadata {
  const socialTitle = title ? `${title} | ${siteName}` : siteTitle;
  const images = [
    { url: `/og/${shareImage}`, alt: shareImageAlt, ...shareImageSize },
  ];
  return {
    title: title ?? { absolute: siteTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: socialTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}

/** Every indexable page. Games come from the games list. */
export function buildSitemap(
  games: Pick<GameEntry, "href" | "addedOn">[],
): MetadataRoute.Sitemap {
  // The home page and the game list both change when a game is added.
  const lastModified = games
    .map((game) => game.addedOn)
    .sort()
    .at(-1);
  return [
    { url: absoluteUrl("/"), lastModified },
    { url: absoluteUrl("/games"), lastModified },
    ...games.map(({ href }) => ({ url: absoluteUrl(href) })),
    { url: absoluteUrl("/about") },
  ];
}

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: absoluteUrl("/"),
  description: siteDescription,
  inLanguage: "en",
  author,
};

export const gameListStructuredData = (
  games: Pick<GameEntry, "name" | "href">[],
) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: games.map(({ name, href }, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    url: absoluteUrl(href),
  })),
});

/** A free browser game plus its Home > Games > game breadcrumb. */
export const gameStructuredData = ({
  name,
  description,
  href,
  addedOn,
  tags = [],
}: GameEntry) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["VideoGame", "WebApplication"],
      name,
      description,
      url: absoluteUrl(href),
      image: absoluteUrl(`/og/${gameSlug(href)}`),
      datePublished: addedOn,
      ...(tags.length > 0 && { keywords: tags.join(", ") }),
      inLanguage: "en",
      applicationCategory: "GameApplication",
      operatingSystem: "Any",
      gamePlatform: "Web browser",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      author,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", path: "/" },
        { name: "Games", path: "/games" },
        { name, path: href },
      ].map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        item: absoluteUrl(crumb.path),
      })),
    },
  ],
});
