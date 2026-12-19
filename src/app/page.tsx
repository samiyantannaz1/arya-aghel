// import FeaturedProjects from "@/components/FeaturedProjects";
// import Hero from "@/components/Hero";
// import Philosophy from "@/components/Philosophy";
// import StageCards from "@/components/StageCards";
// import StudioVision from "@/components/StudioVision";
// import { projects, type Img, type Project } from "@/data/projects";
// import { siteImages } from "@/data/site-images";

// // الگوی چیدمان کارت‌های پروژه: ۲ = دو عکس، ۱ = یک عکس
// const LAYOUT: (1 | 2)[] = [2, 1, 2, 1, 2, 2, 1, 2];

// const isPortrait = (img: Img) => img.height > img.width;

// // برای هر پروژه عکس مناسب انتخاب می‌کند (عمودی و افقی). اگر عکسی نبود null می‌دهد
// // و Placeholder نمایش داده می‌شود.
// function pickImages(project: Project, count: 1 | 2): (Img | null)[] {
//   if (project.home.length >= count) return project.home.slice(0, count);

//   const pool: Img[] = [
//     project.cover,
//     ...project.gallery.flatMap((block) => block.columns.flat()),
//   ].filter((img): img is Img => Boolean(img));

//   const portrait = pool.find(isPortrait) ?? null;
//   const landscape = pool.find((img) => !isPortrait(img)) ?? null;

//   return count === 2 ? [portrait, landscape] : [landscape ?? pool[0] ?? null];
// }

// export default function Home() {
//   const featured = projects.slice(0, 8).map((project, index) => {
//     const layout = LAYOUT[index] ?? (index % 2 === 0 ? 2 : 1);
//     return {
//       slug: project.slug,
//       title: project.title,
//       location: project.location,
//       year: project.year,
//       layout,
//       images: pickImages(project, layout),
//     };
//   });

//   return (
//     <main>
//       <Hero images={siteImages.hero} />

//       {/* Hero ثابت می‌ماند و این بخش با اسکرول روی آن می‌آید */}
//       <div className="relative z-10">
//         <div
//           aria-hidden="true"
//           className="h-[40vh] bg-gradient-to-b from-transparent to-bg"
//         />

//         <div className="relative">
//           <FeaturedProjects projects={featured} />
//           <Philosophy />

//           <section className="px-2 py-20 sm:px-4 md:py-32">
//             <StageCards />
//           </section>

//           <StudioVision image={siteImages.owner} />
//         </div>
//       </div>
//     </main>
//   );
// }


import FeaturedProjects from "@/components/FeaturedProjects";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import StageCards from "@/components/StageCards";
import StudioVision from "@/components/StudioVision";
import { projects, type Img, type Project } from "@/data/projects";
import { siteImages } from "@/data/site-images";

// تعداد پروژه‌هایی که در صفحه‌ی اول نمایش داده می‌شوند


// الگوی چیدمان کارت‌های پروژه: ۲ = دو عکس، ۱ = یک عکس
const LAYOUT: (1 | 2)[] = [2, 1, 2, 1, 2, 2, 1, 2];

const isPortrait = (img: Img) => img.height > img.width;

// برای هر پروژه عکس مناسب انتخاب می‌کند (عمودی و افقی). اگر عکسی نبود null می‌دهد
// و Placeholder نمایش داده می‌شود.
function pickImages(project: Project, count: 1 | 2): (Img | null)[] {
  if (project.home.length >= count) return project.home.slice(0, count);
const pool: Img[] = [
  project.disc,
  project.cover,
  ...project.gallery.flatMap((block) => block.columns.flat()),
].filter((img): img is Img => Boolean(img));

  const portrait = pool.find(isPortrait) ?? null;
  const landscape = pool.find((img) => !isPortrait(img)) ?? null;

  return count === 2 ? [portrait, landscape] : [landscape ?? pool[0] ?? null];
}

export default function Home() {
 const featured = projects.filter((project) => project.featured).map((project, index) => {
    const layout = LAYOUT[index] ?? (index % 2 === 0 ? 2 : 1);
    return {
      slug: project.slug,
      title: project.title,
      location: project.location,
      year: project.year,
      layout,
      images: pickImages(project, layout),
    };
  });

  return (
    <main>
      <Hero images={siteImages.hero} />

      {/* Hero ثابت می‌ماند و این بخش با اسکرول روی آن می‌آید */}
      <div className="relative z-10">
        <div
          aria-hidden="true"
          className="h-[40vh] bg-gradient-to-b from-transparent to-bg"
        />

        <div className="relative">
          <FeaturedProjects projects={featured} />
          <Philosophy />

          <section className="px-2 py-20 sm:px-4 md:py-32">
            <StageCards />
          </section>

          <StudioVision image={siteImages.owner} />
        </div>
      </div>
    </main>
  );
}