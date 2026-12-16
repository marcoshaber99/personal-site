import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { tagline } from "@/data/content";

const defaultImage = {
  url: "/og/marco-haber.png",
  width: 1200,
  height: 630,
  alt: `Marco Haber — ${tagline}`,
};

export const siteOpenGraph = {
  type: "website",
  locale: "en_US",
  siteName: "Marco Haber",
  url: "/",
  images: [defaultImage],
} satisfies Metadata["openGraph"];

export function postImage(slug: string, title: string) {
  const url = `/og/${slug}-og.webp`;
  if (!existsSync(join(process.cwd(), "public", url))) return defaultImage;

  const [width, height] = slug === "claude-code" ? [2080, 740] : [1200, 630];
  return { url, width, height, alt: title };
}
