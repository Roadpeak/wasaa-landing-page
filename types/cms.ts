export interface CTAButton {
  label: string;
  link: string;
}

export interface HeroSection {
  type: "hero";
  headline: string;
  subheadline: string;
  cta?: CTAButton;
  secondaryCta?: CTAButton;
}

export interface HeroCardsSection {
  type: "hero-cards";
  headline: string;
  subheadline?: string;
  cta?: CTAButton;
  secondaryCta?: CTAButton;
  cards: Array<{
    image: string;
    alt: string;
  }>;
}

export interface FeatureItem {
  title: string;
  description: string;
  link?: string;
  icon?: string;
  image?: string;
}

export interface FeaturesSection {
  type: "features";
  title?: string;
  items: FeatureItem[];
}

export interface ContentSection {
  type: "content";
  title: string;
  description: string;
}

export interface CTASection {
  type: "cta";
  message: string;
  button: CTAButton;
}

export interface BentoGridItem {
  title: string;
  description: string;
  image?: string;
  bgColor?: string;
  size?: "small" | "medium" | "large";
}

export interface BentoGridSection {
  type: "bento";
  title?: string;
  items: BentoGridItem[];
}

export interface ProductShowcaseSection {
  type: "product-showcase";
  headline: string;
  subheadline?: string;
  images: string[];
}

export interface CommunitySection {
  type: "community";
  headline: string;
  subheadline?: string;
  profiles: Array<{
    image: string;
    name: string;
    role: string;
    bgColor: string;
  }>;
}

export interface SolutionCard {
  title: string;
  description: string;
  image: string;
  features: string[];
  cta: CTAButton;
  bgGradient: string;
}

export interface SolutionCardsSection {
  type: "solution-cards";
  title?: string;
  items: SolutionCard[];
}

export interface TrustedBySection {
  type: "trusted-by";
  title: string;
  logos: string[];
}

export interface DeveloperHeroSection {
  type: "developer-hero";
  headline: string;
  subheadline: string;
  codeSnippet?: string;
}

export interface DeveloperFeatureItem {
  title: string;
  description: string;
  image?: string;
  code?: string;
  language?: string;
}

export interface DeveloperFeaturesSection {
  type: "developer-features";
  title?: string;
  items: DeveloperFeatureItem[];
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: CTAButton;
  highlighted: boolean;
}

export interface PricingCardsSection {
  type: "pricing-cards";
  plans: PricingPlan[];
}

export interface CompanyStoryItem {
  title: string;
  description: string;
  image: string;
}

export interface CompanyStorySection {
  type: "company-story";
  sections: CompanyStoryItem[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsSection {
  type: "stats";
  title?: string;
  items: StatItem[];
}

export interface CompanyLinkItem {
  title: string;
  description: string;
  link: string;
  icon: string;
}

export interface CompanyLinksSection {
  type: "company-links";
  title?: string;
  items: CompanyLinkItem[];
}

export interface ResourceCategory {
  title: string;
  description: string;
  link: string;
  icon: string;
  count: number;
  featured: Array<{
    title: string;
    description: string;
    link: string;
  }>;
}

export interface ResourceHubSection {
  type: "resource-hub";
  title?: string;
  categories: ResourceCategory[];
}

export interface ProductFeature {
  title: string;
  description: string;
  image: string;
  features: string[];
  link?: string;
}

export interface ProductFeaturesSection {
  type: "product-features";
  title?: string;
  items: ProductFeature[];
}

export interface PlatformDownload {
  platform: string;
  description: string;
  link: string;
  icon: string;
  badge?: string;
}

export interface DownloadCardsSection {
  type: "download-cards";
  title?: string;
  subtitle?: string;
  platforms: PlatformDownload[];
}

export type PageSection =
  | HeroSection
  | HeroCardsSection
  | FeaturesSection
  | ContentSection
  | CTASection
  | BentoGridSection
  | ProductShowcaseSection
  | CommunitySection
  | SolutionCardsSection
  | TrustedBySection
  | DeveloperHeroSection
  | DeveloperFeaturesSection
  | PricingCardsSection
  | CompanyStorySection
  | StatsSection
  | CompanyLinksSection
  | ResourceHubSection
  | ProductFeaturesSection
  | DownloadCardsSection;

export interface Page {
  title: string;
  description: string;
  sections: PageSection[];
}

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface FooterSection {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

export interface Navigation {
  main: NavLink[];
  footer: FooterSection[];
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  date: string;
  author: string;
  category: string;
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  content: string;
  category: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  summary: string;
  content: string;
  industry: string;
  metrics: {
    [key: string]: string;
  };
}
