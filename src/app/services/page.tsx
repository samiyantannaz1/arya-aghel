import type { Metadata } from "next";
import ServicesView from "@/components/ServicesView";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Architectural design, interior design, renovation, equipment and author’s supervision.",
};

export default function ServicesPage() {
  return <ServicesView />;
}