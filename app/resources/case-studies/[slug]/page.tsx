import { notFound } from "next/navigation";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/cms";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: study.title,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <PageHeader title={study.title} description={study.summary} />
      <article className="px-6 py-16 max-w-4xl mx-auto">
        <div className="text-sm text-blue-600 font-medium mb-8">
          {study.industry}
        </div>

        <div className="bg-blue-50 p-8 rounded-lg mb-12">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Key Metrics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(study.metrics).map(([key, value]) => (
              <div key={key}>
                <div className="text-3xl font-bold text-blue-600 mb-1">{value}</div>
                <div className="text-sm text-gray-600 capitalize">{key}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="prose prose-lg max-w-none">
          {study.content.split("\n").map((paragraph, index) => {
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
            } else if (paragraph.startsWith("> ")) {
              return (
                <blockquote key={index} className="border-l-4 border-blue-600 pl-4 italic text-gray-700 my-6">
                  {paragraph.replace("> ", "")}
                </blockquote>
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
