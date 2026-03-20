"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import type { HeroSection } from "@/types/cms";

export default function AnimatedHero({
  headline,
  subheadline,
  cta,
  secondaryCta,
}: HeroSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create master timeline
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      // Background fade in
      tl.from(containerRef.current, {
        opacity: 0,
        duration: 0.6,
      })
        // Logo animation - scale in with rotation
        .from(
          logoRef.current,
          {
            opacity: 0,
            scale: 0,
            rotation: -180,
            duration: 1,
            ease: "back.out(1.7)",
          },
          0.1
        )
        // Headline animation - slide down from top
        .from(
          headlineRef.current,
          {
            opacity: 0,
            y: -100,
            duration: 1.2,
            ease: "power3.out",
          },
          0.3
        )
        // Subheadline - slide up from bottom
        .from(
          subheadlineRef.current,
          {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out",
          },
          0.5
        )
        // CTA buttons - scale in with bounce
        .from(
          ".hero-cta",
          {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
          0.8
        );

      // Continuous floating animation for logo
      gsap.to(logoRef.current, {
        y: -15,
        duration: 2.5,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
      });

      // Continuous floating animation for buttons
      gsap.to(".hero-cta", {
        y: -10,
        duration: 2,
        ease: "power1.inOut",
        yoyo: true,
        repeat: -1,
        stagger: {
          each: 0.2,
          repeat: -1,
        },
      });

      // Hover animations for buttons
      const buttons = containerRef.current?.querySelectorAll(".hero-cta");
      buttons?.forEach((button) => {
        button.addEventListener("mouseenter", () => {
          gsap.to(button, {
            scale: 1.05,
            duration: 0.3,
            ease: "power1.out",
          });
        });

        button.addEventListener("mouseleave", () => {
          gsap.to(button, {
            scale: 1,
            duration: 0.3,
            ease: "power1.out",
          });
        });
      });
    }, containerRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-6 py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Animated Logo */}
        <div ref={logoRef} className="flex justify-center mb-8">
          <div className="relative w-20 h-20 md:w-28 md:h-28">
            <Image
              src="/logo.svg"
              alt="WasaaChat Logo"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        <h1
          ref={headlineRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-gray-900 mb-8 leading-[1.1] tracking-tight"
          style={{
            fontFeatureSettings: '"ss01", "ss02"',
            letterSpacing: '-0.02em'
          }}
        >
          {headline}
        </h1>
        <p
          ref={subheadlineRef}
          className="text-xl md:text-2xl lg:text-3xl text-gray-600 mb-12 max-w-4xl mx-auto font-medium leading-relaxed"
        >
          {subheadline}
        </p>
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
          {cta && (
            <Link
              href={cta.link}
              className="hero-cta inline-block px-10 py-5 bg-blue-600 text-white font-bold text-lg rounded-2xl hover:bg-blue-700 transition-colors shadow-2xl hover:shadow-blue-500/50"
            >
              {cta.label}
            </Link>
          )}
          {secondaryCta && (
            <Link
              href={secondaryCta.link}
              className="hero-cta inline-block px-10 py-5 bg-white text-blue-600 font-bold text-lg rounded-2xl border-2 border-blue-600 hover:bg-blue-50 transition-colors shadow-2xl hover:shadow-blue-500/30"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
