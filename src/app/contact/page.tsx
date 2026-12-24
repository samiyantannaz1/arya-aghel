import type { Metadata } from "next";
import ContactView from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us about your project. Call, write or send an inquiry to Arya Aghel Architecture Studio.",
};

export default function ContactPage() {
  return <ContactView />;
}