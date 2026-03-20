import { getPage } from "@/lib/cms";
import SectionRenderer from "./SectionRenderer";

interface CMSPageProps {
  slug: string;
}

export default function CMSPage({ slug }: CMSPageProps) {
  const page = getPage(slug);

  return <SectionRenderer sections={page.sections} />;
}
