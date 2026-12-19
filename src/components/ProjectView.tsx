"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LanguageContext";
import type { Project } from "@/data/projects";
import ProjectGallery from "./ProjectGallery";
import ProjectHero, { type Adjacent } from "./ProjectHero";
import ProjectIntro from "./ProjectIntro";
import ProjectNav from "./ProjectNav";

// صفحه‌ی هر پروژه server است (برای generateStaticParams و metadata)
// و محتوایش در این کامپوننت کلاینت دوزبانه می‌شود.
export default function ProjectView({
  project,
  prev,
  next,
}: {
  project: Project;
  prev: Adjacent | null;
  next: Adjacent | null;
}) {
  const { d, pick } = useLang();

  return (
    <main>
      <ProjectHero
        title={project.title}
        hero={project.hero?.src ?? null}
        location={project.location}
        area={project.area}
        year={project.year}
        prev={prev}
        next={next}
      />

      <ProjectIntro project={project} />

      {project.plan && (
        <section className="bg-deep px-5 py-12 md:py-16">
          <div className="mx-auto w-full max-w-[1050px]">
            <Image
              src={project.plan.src}
              alt={`${pick(project.title)} ${d.project.planAlt}`}
              width={project.plan.width}
              height={project.plan.height}
              sizes="(max-width: 768px) 100vw, 1050px"
              className="mx-auto h-auto max-h-[850px] w-full object-contain"
            />
          </div>
        </section>
      )}

      <ProjectGallery blocks={project.gallery} title={project.title} />
      <ProjectNav prev={prev} next={next} />
    </main>
  );
}
