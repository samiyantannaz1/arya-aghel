
import { asset } from "@/lib/asset";

export const site = (name: string) => asset(`/images/site/${name}.webp`);

export const siteImages = {
  hero: [
    site("hero-01"),
    site("hero-02"),
    site("hero-03"),
    site("hero-04"),
    site("hero-05"),
  ],

  heroMobile: [
    asset("/images/site/mobile/hero-01.webp"),
    asset("/images/site/mobile/hero-02.webp"),
    asset("/images/site/mobile/hero-03.webp"),
    asset("/images/site/mobile/hero-04.webp"),
    asset("/images/site/mobile/hero-05.webp"),
  ],

  aboutBanner: null as string | null,
  owner: null as string | null,
  services: {} as Record<string, string | null>,
};