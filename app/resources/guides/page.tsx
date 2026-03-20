import Link from "next/link";
import { getGuides } from "@/lib/cms";
import PageHeader from "@/components/PageHeader";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guides - WasaaChat",
  description: "Step-by-step guides to help you get the most out of WasaaChat",
};

export default function GuidesPage() {
  const guides = getGuides();

  return (
    <>
      <PageHeader
        title="Guides"
        description="Step-by-step guides to help you get the most out of WasaaChat"
      />
      <div className="px-6 py-16 max-w-5xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2">
          {guides.map((guide) => (
            <article
              key={guide.slug}
              className="p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-lg transition"
            >
              <div className="text-sm text-blue-600 font-medium mb-2">
                {guide.category}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                <Link
                  href={`/resources/guides/${guide.slug}`}
                  className="hover:text-blue-600 transition"
                >
                  {guide.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4">{guide.description}</p>
              <Link
                href={`/resources/guides/${guide.slug}`}
                className="text-blue-600 font-medium hover:text-blue-700 transition"
              >
                Read guide →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
