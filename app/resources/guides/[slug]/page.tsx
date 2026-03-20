import { notFound } from "next/navigation";
import { getGuide, getGuideSlugs } from "@/lib/cms";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getGuideSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: guide.title,
    description: guide.description,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  return (
    <>
      <PageHeader title={guide.title} description={guide.description} />
      <article className="px-6 py-16 max-w-4xl mx-auto">
        <div className="text-sm text-blue-600 font-medium mb-8">
          {guide.category}
        </div>
        <div className="prose prose-lg max-w-none">
          {guide.content.split("\n").map((paragraph, index) => {
            if (paragraph.startsWith("## ")) {
              return (
                <h2 key={index} className="text-2xl font-bold text-gray-900 mt-8 mb-4">
                  {paragraph.replace("## ", "")}
                </h2>
              );
            } else if (paragraph.startsWith("### ")) {
              return (
                <h3 key={index} className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                  {paragraph.replace("### ", "")}
                </h3>
              );
            } else if (paragraph.trim() === "") {
              return null;
            } else {
              return (
                <p key={index} className="mb-4 text-gray-700 leading-relaxed">
                  {paragraph}
                </p>
              );
            }
          })}
        </div>
      </article>
    </>
  );
}
