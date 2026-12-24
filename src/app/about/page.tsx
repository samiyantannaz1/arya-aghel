
import type { Metadata } from "next";
import AboutView from "@/components/AboutView";
import { projects, type Img } from "@/data/projects";
import { asset } from "@/lib/asset";
export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Arya Aghel Architecture Studio, specializing in architecture and interior design.",
};

// عکس‌های عمودی پروژه‌ها (حداکثر ۲ عکس از هر پروژه)
function portraitImages(limit: number): Img[] {
  const result: Img[] = [];
  const seen = new Set<string>();

  for (const project of projects) {
    const pool = [
      ...project.home,
      project.cover,
      ...project.gallery.flatMap((block) => block.columns.flat()),
    ].filter((img): img is Img => Boolean(img));

    const portraits = pool
      .filter((img) => img.height > img.width && !seen.has(img.src))
      .slice(0, 2);

    portraits.forEach((img) => seen.add(img.src));
    result.push(...portraits);

    if (result.length >= limit) break;
  }

  return result.slice(0, limit);
}

// دو تصویر مکمل گالری About
// دو تصویر مکمل گالری About
const aboutImages: Img[] = [
  {
    src: asset("/images/about/architectural-details.webp"),
    width: 1138,
    height: 1382,
  },
  {
    src: asset("/images/about/interior-spaces.webp"),
    width: 941,
    height: 1672,
  },
];

export default function AboutPage() {
  const gallery = [...portraitImages(6), ...aboutImages];

  return <AboutView gallery={gallery} />;
}
