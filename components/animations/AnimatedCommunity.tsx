"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CommunitySection } from "@/types/cms";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedCommunity({
  headline,
  subheadline,
  profiles,
}: CommunitySection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const profilesRef = useRef<HTMLDivElement>(null);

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
          scale: 0.9,
          duration: 1,
          ease: "back.out(1.3)",
        });
      }

      // Profile cards animation
      const profileCards = profilesRef.current?.querySelectorAll(".profile-card");
      if (profileCards) {
        gsap.from(profileCards, {
          scrollTrigger: {
            trigger: profilesRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          scale: 0.8,
          y: 50,
          duration: 0.8,
          stagger: {
            amount: 0.6,
            from: "random",
          },
          ease: "back.out(1.5)",
        });

        // Hover effects
        profileCards.forEach((card) => {
          card.addEventListener("mouseenter", () => {
            gsap.to(card, {
              scale: 1.05,
              y: -10,
              rotation: 2,
              duration: 0.3,
              ease: "power2.out",
            });
          });

          card.addEventListener("mouseleave", () => {
            gsap.to(card, {
              scale: 1,
              y: 0,
              rotation: 0,
              duration: 0.3,
              ease: "power2.out",
            });
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-6 py-20 md:py-32 bg-gray-900 overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Headline */}
        <div ref={headlineRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {headline}
          </h2>
          {subheadline && (
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              {subheadline}
            </p>
          )}
        </div>

        {/* Profile Cards Grid */}
        <div
          ref={profilesRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {profiles.map((profile, index) => (
            <div
              key={index}
              className="profile-card group cursor-pointer"
              style={{
                transform: `rotate(${Math.random() * 4 - 2}deg)`,
              }}
            >
              <div
                className="relative rounded-[40px] p-8 pb-12 overflow-hidden shadow-2xl transition-all duration-500"
                style={{
                  backgroundColor: profile.bgColor,
                }}
              >
                {/* Profile Image */}
                <div className="relative w-full aspect-square rounded-3xl overflow-hidden mb-6 shadow-lg">
                  <Image
                    src={profile.image}
                    alt={profile.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Profile Info */}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {profile.name}
                  </h3>
                  <p className="text-sm text-gray-700">{profile.role}</p>
                </div>

                {/* Decorative element */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/30 backdrop-blur-sm"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom text ticker (optional) */}
        <div className="mt-16 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...Array(3)].map((_, i) => (
              <span
                key={i}
                className="inline-block mx-8 text-2xl md:text-3xl font-bold text-green-400"
              >
                GET NOTIFIED • GET NOTIFIED • GET NOTIFIED •
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
