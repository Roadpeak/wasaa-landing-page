import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { FeaturesSection } from "@/types/cms";

export default function FeatureGrid({ title, items }: FeaturesSection) {
  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            {title}
          </h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-lg transition group"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 mb-4">{item.description}</p>
              {item.link && (
                <Link
                  href={item.link}
                  className="inline-flex items-center text-blue-600 font-medium hover:text-blue-700 transition"
                >
                  Learn more
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
