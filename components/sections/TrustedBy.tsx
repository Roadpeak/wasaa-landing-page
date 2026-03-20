"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { TrustedBySection } from "@/types/cms";

gsap.registerPlugin(ScrollTrigger);

export default function TrustedBy({ title, logos }: TrustedBySection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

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

      // Marquee animation
      if (marqueeRef.current) {
        const logos = marqueeRef.current.querySelectorAll(".logo-item");

        gsap.from(logos, {
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
        });

        // Continuous floating animation for each logo
        logos.forEach((logo, index) => {
          gsap.to(logo, {
            y: -5,
            duration: 2 + (index % 3) * 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="px-6 py-20 md:py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <h2
          ref={titleRef}
          className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-12"
        >
          {title}
        </h2>
        <div
          ref={marqueeRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-12 items-center"
        >
          {logos.map((logo, index) => (
            <div
              key={index}
              className="logo-item flex items-center justify-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer group"
            >
              <div className="text-2xl md:text-3xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                {logo}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
