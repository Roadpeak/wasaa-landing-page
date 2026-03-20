import type { ContentSection } from "@/types/cms";

export default function ContentBlock({ title, description }: ContentSection) {
  return (
    <section className="px-6 py-16 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          {title}
        </h2>
        <p className="text-lg md:text-xl text-gray-600">{description}</p>
      </div>
    </section>
  );
}
