"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Copy, Check } from "lucide-react";
import type { DeveloperFeaturesSection } from "@/types/cms";

gsap.registerPlugin(ScrollTrigger);

export default function DeveloperFeatures({ title, items }: DeveloperFeaturesSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.from(titleRef.current, {
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power3.out",
        });
      }

      // Feature sections
      const sections = containerRef.current?.querySelectorAll(".developer-feature");
      if (sections) {
        sections.forEach((section) => {
          const textContent = section.querySelector(".feature-text");
          const visualContent = section.querySelector(".feature-visual");

          if (textContent) {
            gsap.from(textContent, {
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: -30,
              duration: 0.8,
              ease: "power3.out",
            });
          }

          if (visualContent) {
            gsap.from(visualContent, {
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: 30,
              duration: 0.8,
              ease: "power3.out",
            });
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-20 text-center"
          >
            {title}
          </h2>
        )}

        <div className="space-y-32">
          {items.map((item, index) => (
            <div
              key={index}
              className={`developer-feature grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "" : ""
              }`}
            >
              {/* Text Content */}
              <div className={`feature-text ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Visual Content - Code or Image */}
              <div className={`feature-visual ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                {item.code ? (
                  // Code snippet
                  <div className="relative bg-gray-950 border border-gray-800 rounded-xl overflow-hidden shadow-xl">
                    {/* Code header */}
                    <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                      </div>
                      <span className="text-xs text-gray-500 font-mono uppercase">
                        {item.language || "code"}
                      </span>
                      <button
                        onClick={() => handleCopy(item.code!, index)}
                        className="p-1.5 hover:bg-gray-800 rounded transition-colors group"
                        aria-label="Copy code"
                      >
                        {copiedIndex === index ? (
                          <Check className="w-4 h-4 text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-gray-500 group-hover:text-gray-300" />
                        )}
                      </button>
                    </div>

                    {/* Code content */}
                    <div className="p-6 overflow-x-auto">
                      <pre className="text-sm md:text-base">
                        <code className="text-gray-100 font-mono leading-relaxed whitespace-pre">
                          {item.code}
                        </code>
                      </pre>
                    </div>
                  </div>
                ) : item.image ? (
                  // Image
                  <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-xl border border-gray-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
