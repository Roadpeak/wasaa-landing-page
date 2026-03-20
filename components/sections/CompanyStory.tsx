"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CompanyStorySection } from "@/types/cms";

gsap.registerPlugin(ScrollTrigger);

export default function CompanyStory({ sections }: CompanyStorySection) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const storyItems = containerRef.current?.querySelectorAll(".story-item");
      if (storyItems) {
        storyItems.forEach((item, index) => {
          const textContent = item.querySelector(".story-text");
          const imageContent = item.querySelector(".story-image");

          if (textContent) {
            gsap.from(textContent, {
              scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: index % 2 === 0 ? -50 : 50,
              duration: 1,
              ease: "power3.out",
            });
          }

          if (imageContent) {
            gsap.from(imageContent, {
              scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: index % 2 === 0 ? 50 : -50,
              duration: 1,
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
      <div className="max-w-7xl mx-auto space-y-24">
        {sections.map((section, index) => (
          <div
            key={index}
            className={`story-item grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center`}
          >
            {/* Text Content */}
            <div className={`story-text ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                {section.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                {section.description}
              </p>
            </div>

            {/* Image Content */}
            <div className={`story-image ${index % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={section.image}
                  alt={section.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
