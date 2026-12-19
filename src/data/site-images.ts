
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
  aboutBanner: null as string | null,
  owner: null as string | null,
  services: {} as Record<string, string | null>,
};
