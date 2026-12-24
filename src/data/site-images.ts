import { asset } from "@/lib/asset";

export const site = (name: string) => asset(`/images/site/${name}.webp`);

export const siteImages = {
  hero: [
    site("hero-01"),
    site("hero-02"),
    site("hero-03"),
  ],

  heroMobile: [
    asset("/images/site/mobile/hero-01.webp"),
    asset("/images/site/mobile/hero-02.webp"),
    asset("/images/site/mobile/hero-03.webp"),
  ],

 aboutBanner: site("about-banner"),
  owner: site("Arya-Aghel-Portrait"),
  services: {} as Record<string, string | null>,
};