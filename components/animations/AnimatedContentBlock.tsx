"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ContentSection } from "@/types/cms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedContentBlock({
  title,
  description,
}: ContentSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split animation - title from left, description from right
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(titleRef.current, {
        opacity: 0,
        x: -50,
        duration: 1,
        ease: "power3.out",
      }).from(
        descriptionRef.current,
        {
          opacity: 0,
          x: 50,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.7" // Overlap animations
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 py-16 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          ref={titleRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
        >
          {title}
        </h2>
        <p
          ref={descriptionRef}
          className="text-lg md:text-xl lg:text-2xl text-gray-600 leading-relaxed"
        >
          {description}
        </p>
      </div>
    </section>
  );
}
