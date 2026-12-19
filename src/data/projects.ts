
import type { Bilingual } from "@/i18n/LanguageContext";
import { projectImages } from "./project-images.generated";

export type Category =
  | "villa"
  | "apartment"
  | "commercial"
  | "residential";

export interface Img {
  src: string;
  width: number;
  height: number;
}

export interface GalleryImg extends Img {
  name: string;
}

export interface GalleryBlock {
  id: string;
  columns: GalleryImg[][];
}

export interface Project {
  slug: string;
  category: Category;
  order: number;
  featured: boolean;
  year: number;
  executionYear: number;
  area: number;
  status: Bilingual;
  services: Bilingual;
  title: Bilingual;
  location: Bilingual;
  description: Bilingual;
  hero: Img | null;
  disc: Img | null;
  cover: Img | null;
  plan: Img | null;
  home: Img[];
  gallery: GalleryBlock[];
}

export const projects = [
  {
    slug: "fereshteh-villa",
    category: "villa",
    order: 1,
    featured: false,
    year: 1401,
    executionYear: 1402,
    area: 700,
    title: {
      en: "Fereshteh Villa",
      fa: "ویلا فرشته",
    },
    location: {
      en: "Shandiz, Mashhad – Imam Reza 21, Fereshteh 4",
      fa: "شاندیز مشهد - امام رضا ۲۱ - فرشته ۴",
    },
    description: {
      en: "A fully modern design tailored to the client's needs.",
      fa: "طراحی کاملاً مدرن بر اساس نیاز کارفرما",
    },
    status: {
      en: "Completed",
      fa: "تکمیل شده",
    },
    services: {
      en: "Full design and supervision",
      fa: "طراحی و نظارت صفر تا صد",
    },
    ...projectImages["fereshteh-villa"],
  },
  {
    slug: "saadi-villa",
    category: "villa",
    order: 2,
    featured: true,
    year: 1400,
    executionYear: 1401,
    area: 1400,
    title: {
      en: "Saadi Villa",
      fa: "ویلا سعدی",
    },
    location: {
      en: "Shahnameh 6 – Saadi 9",
      fa: "شاهنامه ۶ - سعدی ۹",
    },
    description: {
      en: "A modern design tailored to the client's needs.",
      fa: "طراحی مدرن بر اساس نیاز کارفرما",
    },
    status: {
      en: "Completed",
      fa: "تکمیل شده",
    },
    services: {
      en: "Full design and supervision; execution of all woodwork",
      fa: "طراحی و نظارت صفر تا صد؛ اجرای کلیه کارهای چوبی",
    },
    ...projectImages["saadi-villa"],
  },
  {
    slug: "hafez-villa",
    category: "villa",
    order: 3,
    featured: false,
    year: 1401,
    executionYear: 1402,
    area: 700,
    title: {
      en: "Hafez Villa",
      fa: "ویلا حافظ",
    },
    location: {
      en: "Shahnameh 6 – Hafez 13",
      fa: "شاهنامه ۶ - حافظ ۱۳",
    },
    description: {
      en: "Moroccan design shaped around the client's vision.",
      fa: "طراحی مراکشی بر اساس خواسته کارفرما",
    },
    status: {
      en: "Completed",
      fa: "تکمیل شده",
    },
    services: {
      en: "Design and supervision",
      fa: "طراحی و نظارت",
    },
    ...projectImages["hafez-villa"],
  },
  {
    slug: "kafaei-villa",
    category: "villa",
    order: 4,
    featured: false,
    year: 1401,
    executionYear: 1401,
    area: 3200,
    title: {
      en: "Kafaei Villa",
      fa: "ویلا کفایی",
    },
    location: {
      en: "Kafaei Street, Mashhad – between Kafaei 13 and 15",
      fa: "خیابان کفایی مشهد، بین کفایی ۱۳ و ۱۵",
    },
    description: {
      en: "A classic architectural design.",
      fa: "طراحی کلاسیک",
    },
    status: {
      en: "In progress",
      fa: "در حال اجرا",
    },
    services: {
      en: "Design, supervision and construction",
      fa: "طراحی، نظارت و اجرا",
    },
    ...projectImages["kafaei-villa"],
  },
  {
    slug: "bozorgmehr",
    category: "residential",
    order: 5,
    featured: false,
    year: 1398,
    executionYear: 1402,
    area: 650,
    title: {
      en: "Bozorgmehr",
      fa: "بزرگمهر",
    },
    location: {
      en: "End of Bozorgmehr Jonoubi 19, No. 67",
      fa: "انتهای بزرگمهر جنوبی ۱۹، پلاک ۶۷",
    },
    description: {
      en: "A modern design tailored to the client's request.",
      fa: "طراحی مدرن مطابق درخواست کارفرما",
    },
    status: {
      en: "Completed",
      fa: "تکمیل شده",
    },
    services: {
      en: "Design, supervision and construction",
      fa: "طراحی، نظارت و اجرا",
    },
    ...projectImages["bozorgmehr"],
  },
  {
    slug: "ghods",
    category: "residential",
    order: 6,
    featured: false,
    year: 1400,
    executionYear: 1404,
    area: 450,
    title: {
      en: "Ghods",
      fa: "قدس",
    },
    location: {
      en: "Farhad Street, corner of Ghods 17",
      fa: "خیابان فرهاد، نبش قدس ۱۷",
    },
    description: {
      en: "Residential design tailored to the client's request.",
      fa: "طراحی مسکونی مطابق درخواست کارفرما",
    },
    status: {
      en: "Completed",
      fa: "تکمیل شده",
    },
    services: {
      en: "Design, supervision and construction",
      fa: "طراحی، نظارت و اجرا",
    },
    ...projectImages["ghods"],
  },
] satisfies Project[];

projects.sort((a, b) => a.order - b.order);

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
