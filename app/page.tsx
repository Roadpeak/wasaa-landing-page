import { getPage } from "@/lib/cms";
import AnimatedSectionRenderer from "@/components/animations/AnimatedSectionRenderer";

export default function Home() {
  const page = getPage("home");

  return <AnimatedSectionRenderer sections={page.sections} />;
}
