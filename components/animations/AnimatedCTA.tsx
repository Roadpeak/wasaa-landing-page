"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CTASection } from "@/types/cms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedCTA({ message, button }: CTASection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate message
      gsap.from(messageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "back.out(1.4)",
      });

      // Animate button with delay
      gsap.from(buttonRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out",
      });

      // Pulsing glow effect on button
      gsap.to(buttonRef.current, {
        boxShadow: "0 0 40px rgba(37, 99, 235, 0.4)",
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: "power1.inOut",
      });

      // Magnetic button effect
      const button = buttonRef.current;
      if (button) {
        button.addEventListener("mousemove", (e) => {
          const rect = button.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(button, {
            x: x * 0.2,
            y: y * 0.2,
            duration: 0.3,
            ease: "power1.out",
          });
        });

        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)",
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="px-6 py-16 md:py-20 bg-white relative overflow-hidden"
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-100 to-transparent"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2
          ref={messageRef}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8"
        >
          {message}
        </h2>
        <Link
          ref={buttonRef}
          href={button.link}
          className="inline-block px-10 py-4 bg-blue-600 text-white font-semibold text-lg rounded-lg hover:bg-blue-700 transition-colors shadow-xl"
        >
          {button.label}
        </Link>
      </div>
    </section>
  );
}
