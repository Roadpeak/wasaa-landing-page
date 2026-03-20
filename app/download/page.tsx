import CMSPage from "@/components/CMSPage";
import { getPage } from "@/lib/cms";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage("download");
  return {
    title: page.title,
    description: page.description,
  };
}

export default function DownloadPage() {
  return <CMSPage slug="download" />;
}
