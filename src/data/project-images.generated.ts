// این فایل را اسکریپت scripts/build-images.mjs می‌سازد. دستی ویرایشش نکن.
import { asset } from "@/lib/asset";
import type { GalleryBlock, Img } from "./projects";

export interface ProjectImages {
  hero: Img | null;
  cover: Img | null;
  disc: Img | null;
  plan: Img | null;
  home: Img[];
  gallery: GalleryBlock[];
}

const i = (path: string, width: number, height: number): Img => ({
  src: asset(path),
  width,
  height,
});

export const projectImages: Record<string, ProjectImages> = {
  "bozorgmehr": {
    hero: i("/images/projects/bozorgmehr/hero.webp", 1086, 1448),
    cover: i("/images/projects/bozorgmehr/hero.webp", 1086, 1448),
    disc: i("/images/projects/bozorgmehr/hero.webp", 1086, 1448),
    plan: null,
    home: [],
    gallery: [

    ],
  },
  "fereshteh-villa": {
    hero: i("/images/projects/fereshteh-villa/hero.webp", 1491, 1055),
    cover: i("/images/projects/fereshteh-villa/hero.webp", 1491, 1055),
    disc: i("/images/projects/fereshteh-villa/disc.webp", 1138, 1382),
    plan: null,
    home: [],
    gallery: [
      { id: "b1", columns: [[{ name: "gallery-01", ...i("/images/projects/fereshteh-villa/gallery-01.webp", 1491, 1055) }]] },
      { id: "b2", columns: [[{ name: "gallery-02", ...i("/images/projects/fereshteh-villa/gallery-02.webp", 1594, 986) }]] },
      { id: "b3", columns: [[{ name: "gallery-03", ...i("/images/projects/fereshteh-villa/gallery-03.webp", 1144, 1375) }], [{ name: "gallery-05", ...i("/images/projects/fereshteh-villa/gallery-05.webp", 1139, 1381) }], [{ name: "gallery-07", ...i("/images/projects/fereshteh-villa/gallery-07.webp", 1141, 1379) }]] },
      { id: "b4", columns: [[{ name: "gallery-04", ...i("/images/projects/fereshteh-villa/gallery-04.webp", 1491, 1055) }]] },
      { id: "b5", columns: [[{ name: "gallery-06", ...i("/images/projects/fereshteh-villa/gallery-06.webp", 1491, 1055) }]] },
      { id: "b6", columns: [
        [{ name: "gallery-09", ...i("/images/projects/fereshteh-villa/gallery-09.webp", 725, 899) }],
        [{ name: "gallery-10", ...i("/images/projects/fereshteh-villa/gallery-10.webp", 432, 533) }],
      ] },
    ],
  },
  "ghods": {
    hero: i("/images/projects/ghods/hero.webp", 1086, 1448),
    cover: i("/images/projects/ghods/hero.webp", 1086, 1448),
    disc: i("/images/projects/ghods/hero.webp", 1086, 1448),
    plan: null,
    home: [],
    gallery: [

    ],
  },
  "hafez-villa": {
    hero: i("/images/projects/hafez-villa/hero.webp", 1448, 1086),
    cover: i("/images/projects/hafez-villa/hero.webp", 1448, 1086),
    disc: i("/images/projects/hafez-villa/disc.webp", 1086, 1448),
    plan: null,
    home: [],
    gallery: [
      { id: "b1", columns: [[{ name: "gallery-01", ...i("/images/projects/hafez-villa/gallery-01.webp", 1123, 1400) }], [{ name: "gallery-02", ...i("/images/projects/hafez-villa/gallery-02.webp", 1086, 1448) }]] },
      { id: "b2", columns: [[{ name: "gallery-03", ...i("/images/projects/hafez-villa/gallery-03.webp", 1086, 1448) }], [{ name: "gallery-04", ...i("/images/projects/hafez-villa/gallery-04.webp", 1086, 1448) }]] },
      { id: "b3", columns: [[{ name: "gallery-05", ...i("/images/projects/hafez-villa/gallery-05.webp", 1086, 1448) }], [{ name: "gallery-06", ...i("/images/projects/hafez-villa/gallery-06.webp", 941, 1672) }]] },
    ],
  },
  "kafaei-villa": {
    hero: i("/images/projects/kafaei-villa/hero.webp", 1594, 987),
    cover: i("/images/projects/kafaei-villa/hero.webp", 1594, 987),
    disc: i("/images/projects/kafaei-villa/disc.webp", 1086, 1448),
    plan: null,
    home: [],
    gallery: [
      { id: "b1", columns: [[{ name: "gallery-01", ...i("/images/projects/kafaei-villa/gallery-01.webp", 1536, 1024) }]] },
      { id: "b2", columns: [[{ name: "gallery-02", ...i("/images/projects/kafaei-villa/gallery-02.webp", 1536, 1024) }]] },
      { id: "b3", columns: [[{ name: "gallery-03", ...i("/images/projects/kafaei-villa/gallery-03.webp", 1086, 1448) }], [{ name: "gallery-04", ...i("/images/projects/kafaei-villa/gallery-04.webp", 941, 1672) }]] },
      { id: "b4", columns: [[{ name: "gallery-05", ...i("/images/projects/kafaei-villa/gallery-05.webp", 1594, 987) }]] },
    ],
  },
  "saadi-villa": {
    hero: i("/images/projects/saadi-villa/hero.webp", 1672, 941),
    cover: i("/images/projects/saadi-villa/hero.webp", 1672, 941),
    disc: i("/images/projects/saadi-villa/disc.webp", 941, 1672),
    plan: null,
    home: [],
    gallery: [
      { id: "b1", columns: [[{ name: "gallery-01", ...i("/images/projects/saadi-villa/gallery-01.webp", 1600, 900) }]] },
      { id: "b2", columns: [[{ name: "gallery-02", ...i("/images/projects/saadi-villa/gallery-02.webp", 1448, 1086) }]] },
      { id: "b3", columns: [[{ name: "gallery-03", ...i("/images/projects/saadi-villa/gallery-03.webp", 1448, 1086) }]] },
    ],
  },
};
