"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, FileText, Award, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface ResourceCategory {
  title: string;
  description: string;
  link: string;
  icon: string;
  count: number;
  featured: Array<{
    title: string;
    description: string;
    link: string;
  }>;
}

interface ResourceHubSection {
  title?: string;
  categories: ResourceCategory[];
}

const iconMap: Record<string, any> = {
  bookOpen: BookOpen,
  fileText: FileText,
  award: Award,
};

export default function ResourceHub({ title, categories }: ResourceHubSection) {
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

      // Category cards animation
      const cards = containerRef.current?.querySelectorAll(".resource-card");
      if (cards) {
        cards.forEach((card, index) => {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power3.out",
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 py-20 md:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-16 text-center"
          >
            {title}
          </h2>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const IconComponent = iconMap[category.icon] || FileText;

            return (
              <div
                key={index}
                className="resource-card bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-xl hover:border-blue-300 transition-all duration-300"
              >
                {/* Icon and Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                    <IconComponent className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {category.count} {category.count === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Title and Description */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {category.description}
                </p>

                {/* Featured Items */}
                <div className="space-y-4 mb-6">
                  {category.featured.slice(0, 2).map((item, itemIndex) => (
                    <Link
                      key={itemIndex}
                      href={item.link}
                      className="block p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-200 group"
                    >
                      <h4 className="text-sm font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </div>

                {/* View All Link */}
                <Link
                  href={category.link}
                  className="inline-flex items-center text-blue-600 font-semibold text-sm hover:gap-2 transition-all duration-300 group"
                >
                  <span>View all {category.title.toLowerCase()}</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
