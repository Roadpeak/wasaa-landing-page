import Link from "next/link";
import type { HeroSection } from "@/types/cms";

export default function Hero({ headline, subheadline, cta, secondaryCta }: HeroSection) {
  return (
    <section className="px-6 py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-5xl mx-auto text-center">
        <h1
          className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          dangerouslySetInnerHTML={{ __html: headline }}
        />
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
          {subheadline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {cta && (
            <Link
              href={cta.link}
              className="inline-block px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              {cta.label}
            </Link>
          )}
          {secondaryCta && (
            <Link
              href={secondaryCta.link}
              className="inline-block px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
