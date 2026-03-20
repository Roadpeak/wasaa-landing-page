import CMSPage from "@/components/CMSPage";
import { getPage } from "@/lib/cms";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage("careers");
  return {
    title: page.title,
    description: page.description,
  };
}

export default function CareersPage() {
  return <CMSPage slug="careers" />;
}
