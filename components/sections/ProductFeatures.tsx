"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface Feature {
  title: string;
  description: string;
  image: string;
  features: string[];
  link?: string;
}

interface ProductFeaturesSection {
  title?: string;
  items: Feature[];
}

export default function ProductFeatures({ title, items }: ProductFeaturesSection) {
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
          y: 30,
          duration: 1,
          ease: "power3.out",
        });
      }

      // Feature sections animation
      const featureSections = containerRef.current?.querySelectorAll(".product-feature");
      if (featureSections) {
        featureSections.forEach((section) => {
          const textContent = section.querySelector(".feature-text");
          const imageContent = section.querySelector(".feature-image");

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
              className={`product-feature grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center`}
            >
              {/* Text Content */}
              <div className={`feature-text ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {item.title}
                </h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  {item.description}
                </p>

                {/* Feature List */}
                <ul className="space-y-4 mb-8">
                  {item.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-gray-700 leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Optional Link */}
                {item.link && (
                  <Link
                    href={item.link}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Learn more →
                  </Link>
                )}
              </div>

              {/* Image Content */}
              <div className={`feature-image ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
