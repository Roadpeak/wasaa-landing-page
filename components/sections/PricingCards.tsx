"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";
import type { PricingCardsSection } from "@/types/cms";

gsap.registerPlugin(ScrollTrigger);

export default function PricingCards({ plans }: PricingCardsSection) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll(".pricing-card");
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
            delay: index * 0.1,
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card relative ${
                plan.highlighted
                  ? "bg-gradient-to-b from-blue-600 to-blue-700 text-white shadow-2xl scale-105 lg:scale-110 z-10"
                  : "bg-white text-gray-900 shadow-lg"
              } rounded-2xl p-8 flex flex-col transition-all duration-300 hover:shadow-2xl ${
                !plan.highlighted && "hover:-translate-y-2"
              }`}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              {/* Plan name */}
              <h3
                className={`text-2xl font-bold mb-2 ${
                  plan.highlighted ? "text-white" : "text-gray-900"
                }`}
              >
                {plan.name}
              </h3>

              {/* Price */}
              <div className="mb-4">
                <div className="flex items-baseline gap-1">
                  <span
                    className={`text-4xl md:text-5xl font-bold ${
                      plan.highlighted ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  {plan.price !== "Custom" && (
                    <span
                      className={`text-lg ${
                        plan.highlighted ? "text-blue-100" : "text-gray-500"
                      }`}
                    >
                      /{plan.period}
                    </span>
                  )}
                </div>
                {plan.price === "Custom" && (
                  <span
                    className={`text-sm ${
                      plan.highlighted ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              {/* Description */}
              <p
                className={`text-sm mb-8 ${
                  plan.highlighted ? "text-blue-50" : "text-gray-600"
                }`}
              >
                {plan.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-2">
                    <Check
                      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.highlighted ? "text-blue-200" : "text-blue-600"
                      }`}
                      strokeWidth={3}
                    />
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-blue-50" : "text-gray-700"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href={plan.cta.link}
                className={`block text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-white text-blue-600 hover:bg-blue-50 shadow-lg"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
