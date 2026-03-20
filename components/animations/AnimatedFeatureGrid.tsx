"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { MessageSquare, Video, Wallet, ShoppingBag, Radio, Paintbrush } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { FeaturesSection } from "@/types/cms";

// Icon mapping
const iconMap: Record<string, any> = {
  MessageSquare,
  Video,
  Wallet,
  ShoppingBag,
  Radio,
  Paintbrush,
};

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedFeatureGrid({ title, items }: FeaturesSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<SVGSVGElement>(null);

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

      // Individual floating animation
      const bubbles = cardsRef.current?.querySelectorAll(".feature-bubble");
      if (bubbles && bubbles.length > 0) {
        // Initial entrance animation
        gsap.from(bubbles, {
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          scale: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.7)",
        });

        bubbles.forEach((bubble, index) => {
          const element = bubble as HTMLElement;

          // Unique floating parameters for each bubble
          const floatDuration = 3 + (index % 3) * 0.5;
          const floatAmountY = 10 + (index % 2) * 5;
          const floatAmountX = 8 + (index % 3) * 4;
          const rotateAmount = 3 + (index % 3) * 2;

          // Vertical floating
          gsap.to(element, {
            y: `+=${floatAmountY}`,
            duration: floatDuration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.2,
          });

          // Horizontal drift
          gsap.to(element, {
            x: `+=${floatAmountX}`,
            duration: floatDuration * 1.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.3,
          });

          // Gentle rotation
          gsap.to(element, {
            rotation: `+=${rotateAmount}`,
            duration: floatDuration * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.15,
          });
        });

        // Hover interaction
        bubbles.forEach((bubble) => {
          const element = bubble as HTMLElement;
          element.addEventListener("mouseenter", () => {
            gsap.to(element, {
              scale: "+=0.3",
              duration: 0.3,
              ease: "power2.out",
            });
          });

          element.addEventListener("mouseleave", () => {
            gsap.to(element, {
              scale: "-=0.3",
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });
      }

      // Animate connection lines with dynamic positioning
      const pathElements = linesRef.current?.querySelectorAll("path");
      const bubbleElements = cardsRef.current?.querySelectorAll(".feature-bubble");

      if (pathElements && bubbleElements && bubbleElements.length >= 6 && linesRef.current) {
        const container = cardsRef.current;
        if (!container) return;

        const containerRect = container.getBoundingClientRect();

        // Get bubble center positions
        const getBubbleCenter = (bubble: Element) => {
          const rect = bubble.getBoundingClientRect();
          const containerRect = container!.getBoundingClientRect();
          return {
            x: rect.left + rect.width / 2 - containerRect.left,
            y: rect.top + rect.height / 2 - containerRect.top
          };
        };

        const centers = Array.from(bubbleElements).map(getBubbleCenter);

        // Update path data with actual positions
        const paths = [
          `M ${centers[0].x} ${centers[0].y} Q ${(centers[0].x + centers[1].x) / 2} ${centers[0].y - 20} ${centers[1].x} ${centers[1].y}`,
          `M ${centers[1].x} ${centers[1].y} Q ${(centers[1].x + centers[2].x) / 2} ${(centers[1].y + centers[2].y) / 2} ${centers[2].x} ${centers[2].y}`,
          `M ${centers[2].x} ${centers[2].y} Q ${(centers[2].x + centers[3].x) / 2} ${centers[2].y + 20} ${centers[3].x} ${centers[3].y}`,
          `M ${centers[3].x} ${centers[3].y} Q ${(centers[3].x + centers[4].x) / 2} ${(centers[3].y + centers[4].y) / 2} ${centers[4].x} ${centers[4].y}`,
          `M ${centers[4].x} ${centers[4].y} Q ${(centers[4].x + centers[5].x) / 2} ${centers[4].y + 15} ${centers[5].x} ${centers[5].y}`,
          `M ${centers[5].x} ${centers[5].y} Q ${(centers[0].x + centers[5].x) / 2} ${(centers[0].y + centers[5].y) / 2} ${centers[0].x} ${centers[0].y}`,
          `M ${centers[0].x} ${centers[0].y} Q ${centers[0].x + 40} ${(centers[0].y + centers[2].y) / 2} ${centers[2].x} ${centers[2].y}`,
          `M ${centers[1].x} ${centers[1].y} Q ${centers[1].x + 30} ${(centers[1].y + centers[3].y) / 2} ${centers[3].x} ${centers[3].y}`,
        ];

        pathElements.forEach((path, index) => {
          if (paths[index]) {
            path.setAttribute('d', paths[index]);
          }
        });

        // Animate paths
        pathElements.forEach((path) => {
          const length = (path as SVGPathElement).getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        gsap.to(pathElements, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          strokeDashoffset: 0,
          duration: 2,
          stagger: 0.1,
          ease: "power2.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="px-6 py-20 md:py-32 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-20 text-center"
          >
            {title}
          </h2>
        )}
        <div className="relative min-h-[600px] md:min-h-[700px] w-full">
          {/* SVG Connection Lines */}
          <svg
            ref={linesRef}
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{ minHeight: '600px' }}
          >
            {/* Connection paths - will be populated dynamically */}
            <path stroke="#3B82F6" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#8B5CF6" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#EC4899" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#10B981" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#F59E0B" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#6366F1" strokeWidth="2" fill="none" opacity="0.4" />
            <path stroke="#3B82F6" strokeWidth="1.5" fill="none" opacity="0.25" />
            <path stroke="#8B5CF6" strokeWidth="1.5" fill="none" opacity="0.25" />
          </svg>

          <div
            ref={cardsRef}
            className="relative min-h-[600px] md:min-h-[700px] w-full z-10"
          >
          {items.map((item, index) => {
            const IconComponent = item.icon ? iconMap[item.icon] : null;

            // Random positioning with different sizes
            const bubbleConfigs = [
              { top: "5%", left: "8%", size: { sm: 42, md: 48 } },      // Extra large
              { top: "15%", left: "70%", size: { sm: 34, md: 38 } },    // Medium
              { top: "35%", left: "25%", size: { sm: 38, md: 44 } },    // Large
              { top: "42%", left: "82%", size: { sm: 30, md: 34 } },    // Small
              { top: "65%", left: "15%", size: { sm: 36, md: 40 } },    // Medium-large
              { top: "72%", left: "65%", size: { sm: 40, md: 46 } },    // Large
            ];

            const config = bubbleConfigs[index] || { top: "50%", left: "50%", size: { sm: 20, md: 24 } };

            return (
              <div
                key={index}
                className="feature-bubble absolute cursor-pointer"
                style={{
                  top: config.top,
                  left: config.left,
                }}
              >
                {/* Bubble with image - dynamic size */}
                <div
                  className="relative rounded-full overflow-hidden border-3 border-white shadow-xl bg-white"
                  style={{
                    width: `${config.size.sm * 4}px`,
                    height: `${config.size.sm * 4}px`,
                  }}
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes={`${config.size.md * 4}px`}
                    />
                  )}
                </div>

                {/* Title chat bubble */}
                <div className="absolute top-full mt-2.5 left-1/2 -translate-x-1/2 max-w-[120px] md:max-w-[140px]">
                  {/* Chat bubble tail */}
                  <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-blue-600 mx-auto mb-[-1px]"></div>

                  {/* Chat bubble */}
                  <div className="bg-blue-600 rounded-xl px-2.5 py-1.5 shadow-lg">
                    <h3 className="text-xs md:text-sm font-semibold text-white text-center leading-tight">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
