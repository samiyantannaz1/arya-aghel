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
  owner: site("Arya-Aghel-Portrait"),
  services: {} as Record<string, string | null>,
};