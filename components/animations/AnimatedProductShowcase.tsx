"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProductShowcaseSection } from "@/types/cms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedProductShowcase({
  headline,
  subheadline,
  images,
}: ProductShowcaseSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      if (headlineRef.current) {
        gsap.from(headlineRef.current, {
          scrollTrigger: {
            trigger: headlineRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
        });
      }

      // Images cascading animation
      const imageElements = imagesRef.current?.querySelectorAll(".showcase-image");
      if (imageElements) {
        gsap.from(imageElements, {
          scrollTrigger: {
            trigger: imagesRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 100,
          rotateZ: 5,
          duration: 1,
          stagger: {
            amount: 0.4,
            from: "center",
          },
          ease: "back.out(1.2)",
        });

        // Continuous floating animation
        imageElements.forEach((img, index) => {
          gsap.to(img, {
            y: index % 2 === 0 ? -15 : -20,
            duration: 3 + index * 0.3,
            yoyo: true,
            repeat: -1,
            ease: "power1.inOut",
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-6 py-20 md:py-32 overflow-hidden bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Headline Section */}
        <div className="text-center mb-16" ref={headlineRef}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            {headline}
          </h2>
          {subheadline && (
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              {subheadline}
            </p>
          )}
        </div>

        {/* Images Showcase - Phone Mockup Style */}
        <div
          ref={imagesRef}
          className="relative flex justify-center items-center gap-4 md:gap-6 flex-wrap"
        >
          {images.map((image, index) => {
            // Vary sizes and positions for visual interest
            const isCenter = index === Math.floor(images.length / 2);
            const scale = isCenter ? "scale-110" : "scale-100";
            const zIndex = isCenter ? "z-20" : `z-${10 - Math.abs(index - 2)}`;

            return (
              <div
                key={index}
                className={`showcase-image relative ${scale} ${zIndex} transition-transform duration-500`}
                style={{
                  transform: `rotate(${(index - 2) * 3}deg)`,
                }}
              >
                <div className="relative w-[220px] md:w-[280px] h-[400px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl bg-white p-3">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden">
                    <Image
                      src={image}
                      alt={`WasaaChat showcase ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  {/* Phone notch effect */}
                  <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-24 h-6 bg-black rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
