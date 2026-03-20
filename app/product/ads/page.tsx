import CMSPage from "@/components/CMSPage";
import { getPage } from "@/lib/cms";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage("ads");
  return {
    title: page.title,
    description: page.description,
  };
}

export default function AdsPage() {
  return <CMSPage slug="ads" />;
}
