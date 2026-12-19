import type { Metadata } from "next";
import ProjectsView from "@/components/ProjectsView";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected architecture and interior design projects.",
};

export default function ProjectsPage() {
  const items = projects.map(({ slug, title, category, cover }) => ({
    slug,
    title,
    category,
    cover,
  }));

  return (
    <main className="min-h-screen bg-bg px-6 pb-24 pt-36 text-white md:px-10 lg:px-16">
      <ProjectsView projects={items} />
    </main>
  );
}
