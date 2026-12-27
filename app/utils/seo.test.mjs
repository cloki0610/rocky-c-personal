import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import {
  buildSitemap,
  gameStructuredData,
  pageMetadata,
  siteTitle,
  siteUrl,
} from "./seo.ts";

const game = (name, href, addedOn) => ({
  name,
  href,
  addedOn,
  description: `${name} description`,
});

test("the sitemap covers the fixed pages and every listed game", () => {
  const sitemap = buildSitemap([
    game("New", "/games/new", "2026-12-26"),
    game("Old", "/games/old", "2026-09-30"),
  ]);
  assert.deepEqual(
    sitemap.map(({ url }) => url.replace(siteUrl, "")),
    ["/", "/games", "/games/new", "/games/old", "/about"],
  );
  assert.equal(sitemap[0].lastModified, "2026-12-26");
});

test("each page gets its own canonical link, social title, and image", () => {
  const metadata = pageMetadata({
    title: "New",
    description: "Text",
    path: "/games/new",
    shareImage: "new",
  });
  assert.equal(metadata.alternates.canonical, "/games/new");
  assert.equal(metadata.openGraph.title, "New | Rocky.C");
  assert.equal(metadata.openGraph.images[0].url, "/og/new");
  assert.equal(metadata.twitter.images[0].url, "/og/new");
});

test("a page without a title uses the site title as is", () => {
  const metadata = pageMetadata({ description: "Text", path: "/" });
  assert.deepEqual(metadata.title, { absolute: siteTitle });
  assert.equal(metadata.openGraph.title, siteTitle);
});

test("game structured data describes the game and its breadcrumb", () => {
  const [videoGame, breadcrumb] = gameStructuredData(
    game("New", "/games/new", "2026-12-26"),
  )["@graph"];
  assert.equal(videoGame.url, `${siteUrl}/games/new`);
  assert.equal(videoGame.datePublished, "2026-12-26");
  assert.equal("keywords" in videoGame, false);
  assert.deepEqual(
    breadcrumb.itemListElement.map(({ name }) => name),
    ["Home", "Games", "New"],
  );
});

const gamesDir = new URL("../games/", import.meta.url);
const gameFolders = readdirSync(gamesDir).filter((name) =>
  existsSync(new URL(`${name}/page.tsx`, gamesDir)),
);

for (const folder of gameFolders) {
  test(`${folder} is listed and has game metadata and structured data`, () => {
    const href = `/games/${folder}`;
    const list = readFileSync(new URL("utils/constants.ts", gamesDir), "utf8");
    const source = ["layout.tsx", "page.tsx"]
      .map((file) => new URL(`${folder}/${file}`, gamesDir))
      .filter((file) => existsSync(file))
      .map((file) => readFileSync(file, "utf8"))
      .join("\n");
    assert.ok(list.includes(`href: "${href}"`), "missing from the games list");
    assert.match(source, new RegExp(`gameMetadata\\(\\s*"${href}"`));
    assert.ok(source.includes(`<GameJsonLd href="${href}" />`));
  });
}
