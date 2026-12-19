"use client";

import AccentText from "@/i18n/AccentText";
import { useLang } from "@/i18n/LanguageContext";
import ProjectsGrid, { type GridProject } from "./ProjectsGrid";

// صفحه‌ی پروژه‌ها server است (برای metadata)، پس بخش متنی در این کامپوننت کلاینت است
export default function ProjectsView({ projects }: { projects: GridProject[] }) {
  const { d } = useLang();

  return (
    <div className="mx-auto max-w-[1400px]">
      <h1 className="mb-10 text-center text-3xl font-light tracking-tight md:text-5xl rtl:leading-[1.4]">
        <AccentText t={d.projectsPage.title} />
      </h1>
      <ProjectsGrid projects={projects} />
    </div>
  );
}
