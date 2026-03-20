import Hero from "./Hero";
import FeatureGrid from "./FeatureGrid";
import ContentBlock from "./ContentBlock";
import CTA from "./CTA";
import SolutionCards from "./sections/SolutionCards";
import TrustedBy from "./sections/TrustedBy";
import DeveloperHero from "./sections/DeveloperHero";
import DeveloperFeatures from "./sections/DeveloperFeatures";
import PricingCards from "./sections/PricingCards";
import CompanyStory from "./sections/CompanyStory";
import Stats from "./sections/Stats";
import CompanyLinks from "./sections/CompanyLinks";
import ResourceHub from "./sections/ResourceHub";
import ProductFeatures from "./sections/ProductFeatures";
import DownloadCards from "./sections/DownloadCards";
import type { PageSection } from "@/types/cms";

interface SectionRendererProps {
  sections: PageSection[];
}

export default function SectionRenderer({ sections }: SectionRendererProps) {
  return (
    <>
      {sections.map((section, index) => {
        switch (section.type) {
          case "hero":
            return <Hero key={index} {...section} />;
          case "features":
            return <FeatureGrid key={index} {...section} />;
          case "content":
            return <ContentBlock key={index} {...section} />;
          case "cta":
            return <CTA key={index} {...section} />;
          case "solution-cards":
            return <SolutionCards key={index} {...section} />;
          case "trusted-by":
            return <TrustedBy key={index} {...section} />;
          case "developer-hero":
            return <DeveloperHero key={index} {...section} />;
          case "developer-features":
            return <DeveloperFeatures key={index} {...section} />;
          case "pricing-cards":
            return <PricingCards key={index} {...section} />;
          case "company-story":
            return <CompanyStory key={index} {...section} />;
          case "stats":
            return <Stats key={index} {...section} />;
          case "company-links":
            return <CompanyLinks key={index} {...section} />;
          case "resource-hub":
            return <ResourceHub key={index} {...section} />;
          case "product-features":
            return <ProductFeatures key={index} {...section} />;
          case "download-cards":
            return <DownloadCards key={index} {...section} />;
          default:
            return null;
        }
      })}
    </>
  );
}
