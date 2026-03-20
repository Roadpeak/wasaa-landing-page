import CMSPage from "@/components/CMSPage";
import { getPage } from "@/lib/cms";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage("contact");
  return {
    title: page.title,
    description: page.description,
  };
}

export default function ContactPage() {
  return <CMSPage slug="contact" />;
}
