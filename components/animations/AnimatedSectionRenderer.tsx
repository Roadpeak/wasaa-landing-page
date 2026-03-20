import AnimatedHero from "./AnimatedHero";
import AnimatedHeroCards from "./AnimatedHeroCards";
import AnimatedFeatureGrid from "./AnimatedFeatureGrid";
import AnimatedContentBlock from "./AnimatedContentBlock";
import AnimatedCTA from "./AnimatedCTA";
import AnimatedBentoGrid from "./AnimatedBentoGrid";
import AnimatedProductShowcase from "./AnimatedProductShowcase";
import AnimatedCommunity from "./AnimatedCommunity";
import type { PageSection } from "@/types/cms";

interface AnimatedSectionRendererProps {
  sections: PageSection[];
}

export default function AnimatedSectionRenderer({
  sections,
}: AnimatedSectionRendererProps) {
  return (
    <>
      {sections.map((section, index) => {
        switch (section.type) {
          case "hero":
            return <AnimatedHero key={index} {...section} />;
          case "hero-cards":
            return <AnimatedHeroCards key={index} {...section} />;
          case "features":
            return <AnimatedFeatureGrid key={index} {...section} />;
          case "content":
            return <AnimatedContentBlock key={index} {...section} />;
          case "cta":
            return <AnimatedCTA key={index} {...section} />;
          case "bento":
            return <AnimatedBentoGrid key={index} {...section} />;
          case "product-showcase":
            return <AnimatedProductShowcase key={index} {...section} />;
          case "community":
            return <AnimatedCommunity key={index} {...section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
