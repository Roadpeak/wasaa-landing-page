import Link from "next/link";
import type { CTASection } from "@/types/cms";

export default function CTA({ message, button }: CTASection) {
  return (
    <section className="px-6 py-16 md:py-20 bg-black">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
          {message}
        </h2>
        <Link
          href={button.link}
          className="inline-block px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition"
        >
          {button.label}
        </Link>
      </div>
    </section>
  );
}
