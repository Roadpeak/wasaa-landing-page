import Link from "next/link";
import { getCaseStudies } from "@/lib/cms";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies - WasaaChat",
  description: "Success stories from WasaaChat users around the world",
};

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies();

  return (
    <>
      <PageHeader
        title="Case Studies"
        description="Success stories from WasaaChat users around the world"
      />
      <div className="px-6 py-16 max-w-5xl mx-auto">
        <div className="grid gap-8">
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="p-8 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-lg transition"
            >
              <div className="text-sm text-blue-600 font-medium mb-2">
                {study.industry}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                <Link
                  href={`/resources/case-studies/${study.slug}`}
                  className="hover:text-blue-600 transition"
                >
                  {study.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-6">{study.summary}</p>
              <div className="flex flex-wrap gap-6 mb-4">
                {Object.entries(study.metrics).map(([key, value]) => (
                  <div key={key}>
                    <div className="text-2xl font-bold text-blue-600">{value}</div>
                    <div className="text-sm text-gray-600">{key}</div>
                  </div>
                ))}
              </div>
              <Link
                href={`/resources/case-studies/${study.slug}`}
                className="text-blue-600 font-medium hover:text-blue-700 transition"
              >
                Read case study →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
