"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, ArrowRight } from "lucide-react";
import type { SolutionCardsSection } from "@/types/cms";

gsap.registerPlugin(ScrollTrigger);

export default function SolutionCards({ title, items }: SolutionCardsSection) {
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

      // Section animations
      const sections = containerRef.current?.querySelectorAll(".solution-section");
      if (sections) {
        sections.forEach((section) => {
          const textContent = section.querySelector(".solution-text");
          const imageContent = section.querySelector(".solution-image");
          const floatingCard = section.querySelector(".floating-metric");

          // Text content animation
          if (textContent) {
            gsap.from(textContent, {
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: -50,
              duration: 1,
              ease: "power3.out",
            });
          }

          // Image animation
          if (imageContent) {
            gsap.from(imageContent, {
              scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              x: 50,
              duration: 1,
              ease: "power3.out",
            });
          }

          // Floating card animation
          if (floatingCard) {
            gsap.from(floatingCard, {
              scrollTrigger: {
                trigger: section,
                start: "top 70%",
                toggleActions: "play none none reverse",
              },
              opacity: 0,
              y: 30,
              scale: 0.9,
              duration: 0.8,
              delay: 0.5,
              ease: "back.out(1.7)",
            });

            // Floating animation
            gsap.to(floatingCard, {
              y: -10,
              duration: 2.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: 1,
            });
          }
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 pt-4 pb-20 md:pt-6 md:pb-32 bg-white">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 text-center"
          >
            {title}
          </h2>
        )}
        <div className="space-y-32">
          {items.map((item, index) => (
            <div
              key={index}
              className={`solution-section grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Text Content */}
              <div className={`solution-text ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-lg md:text-xl mb-8 leading-relaxed">
                  {item.description}
                </p>

                {/* Features list */}
                <ul className="space-y-4 mb-10">
                  {item.features.slice(0, 3).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className={`mt-1 p-1.5 rounded-full bg-gradient-to-r ${item.bgGradient}`}>
                        <Check className="w-4 h-4 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-700 text-base md:text-lg">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Link
                  href={item.cta.link}
                  className={`inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r ${item.bgGradient} text-white font-semibold text-lg rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300`}
                >
                  {item.cta.label}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Image Content */}
              <div className={`solution-image relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />

                  {/* Floating metric card overlay */}
                  <div className="floating-metric absolute bottom-8 left-8 right-8 md:left-12 md:right-auto md:bottom-12">
                    <div className={`bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-6 max-w-sm border border-gray-100`}>
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${item.bgGradient} flex items-center justify-center`}>
                          <Check className="w-7 h-7 text-white" strokeWidth={3} />
                        </div>
                        <div>
                          <div className="text-gray-500 text-sm font-medium mb-1">
                            {item.features[0] || "Key Feature"}
                          </div>
                          <div className="text-gray-900 text-2xl font-bold">
                            {index === 0 && "Unlimited"}
                            {index === 1 && "Monetize"}
                            {index === 2 && "Sell More"}
                            {index === 3 && "Scale Fast"}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
