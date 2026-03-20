import pagesData from "@/cms/pages.json";
import navigationData from "@/cms/navigation.json";
import blogData from "@/cms/blog.json";
import guidesData from "@/cms/guides.json";
import caseStudiesData from "@/cms/case-studies.json";

import type { Page, Navigation, BlogPost, Guide, CaseStudy } from "@/types/cms";

// Type the imported data
const pages = pagesData as Record<string, Page>;
const navigation = navigationData as Navigation;
const blog = blogData as BlogPost[];
const guides = guidesData as Guide[];
const caseStudies = caseStudiesData as unknown as CaseStudy[];

/**
 * Get a single page by slug
 */
export function getPage(slug: string): Page {
  const page = pages[slug];

  if (!page) {
    throw new Error(`Page not found: ${slug}`);
  }

  return page;
}

/**
 * Get all pages
 */
export function getAllPages(): Record<string, Page> {
  return pages;
}

/**
 * Get all page slugs (useful for static generation)
 */
export function getAllPageSlugs(): string[] {
  return Object.keys(pages);
}

/**
 * Get navigation data
 */
export function getNavigation(): Navigation {
  return navigation;
}

/**
 * Get all blog posts
 */
export function getBlogPosts(): BlogPost[] {
  return blog.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

/**
 * Get a single blog post by slug
 */
export function getBlogPost(slug: string): BlogPost | undefined {
  return blog.find((post) => post.slug === slug);
}

/**
 * Get all blog post slugs
 */
export function getBlogPostSlugs(): string[] {
  return blog.map((post) => post.slug);
}

/**
 * Get all guides
 */
export function getGuides(): Guide[] {
  return guides;
}

/**
 * Get a single guide by slug
 */
export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

/**
 * Get all guide slugs
 */
export function getGuideSlugs(): string[] {
  return guides.map((guide) => guide.slug);
}

/**
 * Get all case studies
 */
export function getCaseStudies(): CaseStudy[] {
  return caseStudies;
}

/**
 * Get a single case study by slug
 */
export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

/**
 * Get all case study slugs
 */
export function getCaseStudySlugs(): string[] {
  return caseStudies.map((study) => study.slug);
}
