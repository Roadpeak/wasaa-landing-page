"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BentoGridSection } from "@/types/cms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedBentoGrid({ title, items }: BentoGridSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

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
          y: 50,
          duration: 1,
          ease: "power3.out",
        });
      }

      // Bento items stagger animation
      const bentoItems = containerRef.current?.querySelectorAll(".bento-item");
      if (bentoItems) {
        gsap.from(bentoItems, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          scale: 0.9,
          y: 50,
          duration: 0.8,
          stagger: {
            amount: 0.6,
            from: "random", // Random stagger for visual interest
          },
          ease: "back.out(1.2)",
        });

        // Hover animations
        bentoItems.forEach((item) => {
          item.addEventListener("mouseenter", () => {
            gsap.to(item, {
              scale: 1.02,
              y: -8,
              duration: 0.4,
              ease: "power2.out",
            });
          });

          item.addEventListener("mouseleave", () => {
            gsap.to(item, {
              scale: 1,
              y: 0,
              duration: 0.4,
              ease: "power2.out",
            });
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            {title}
          </h2>
        )}

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {items.map((item, index) => {
            const gridSpan =
              item.size === "large"
                ? "md:col-span-2 md:row-span-2"
                : item.size === "medium"
                ? "md:col-span-2"
                : "";

            return (
              <div
                key={index}
                className={`bento-item group relative overflow-hidden rounded-3xl p-8 min-h-[280px] cursor-pointer ${gridSpan}`}
                style={{
                  backgroundColor: item.bgColor || "#f3f4f6",
                }}
              >
                {/* Image Background if provided */}
                {item.image && (
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  </div>
                )}

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end">
                  <h3
                    className={`text-2xl md:text-3xl font-bold mb-3 ${
                      item.image ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-base md:text-lg ${
                      item.image ? "text-white/90" : "text-gray-600"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
