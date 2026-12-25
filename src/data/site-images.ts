import { asset } from "@/lib/asset";

export const site = (name: string) => asset(`/images/site/${name}.webp`);

export const siteImages = {
  hero: [
    asset("/images/projects/saadi-villa/hero.webp"),
  ],
  heroMobile: [
    asset("/images/projects/saadi-villa/gallery-03.webp"),
  ],
  aboutBanner: site("about-banner"),
  owner: asset("/images/site/arya-home-portrait.webp"),
  aboutOwner: asset("/images/site/arya-about-portrait.webp"),
  services: {
    "architectural-design": asset("/images/site/طراحی معماری.webp"),
    "interior-design": asset("/images/site/طراحی داخلی.webp"),
    "authors-supervision": asset("/images/site/نظارت.webp"),
    implementation: asset("/images/site/اجرا.webp"),
    renovation: asset("/images/site/بازسازی.webp"),
    equipment: asset("/images/site/تجهیز و حرید.webp"),
  } as Record<string, string | null>,
};
