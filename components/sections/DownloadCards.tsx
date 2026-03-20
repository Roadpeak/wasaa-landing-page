"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Apple, Smartphone, Monitor, Laptop, Globe } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface PlatformDownload {
  platform: string;
  description: string;
  link: string;
  icon: string;
  badge?: string;
}

interface DownloadCardsSection {
  title?: string;
  subtitle?: string;
  platforms: PlatformDownload[];
}

const iconMap: Record<string, any> = {
  apple: Apple,
  android: Smartphone,
  windows: Monitor,
  mac: Laptop,
  web: Globe,
};

export default function DownloadCards({ title, subtitle, platforms }: DownloadCardsSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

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

      // Subtitle animation
      if (subtitleRef.current) {
        gsap.from(subtitleRef.current, {
          scrollTrigger: {
            trigger: subtitleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
          opacity: 0,
          y: 20,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
        });
      }

      // Platform cards animation
      const cards = containerRef.current?.querySelectorAll(".download-card");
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
            scale: 0.95,
            duration: 0.6,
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
      <div className="max-w-6xl mx-auto">
        {/* Web Signup/Login Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link
            href="https://web.wasaachat.com/signup"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-semibold text-base rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Web Signup
          </Link>
          <Link
            href="https://web.wasaachat.com/login"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 font-semibold text-base rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
          >
            Web Login
          </Link>
        </div>

        {title && (
          <h2
            ref={titleRef}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 text-center"
          >
            {title}
          </h2>
        )}

        {subtitle && (
          <p
            ref={subtitleRef}
            className="text-lg md:text-xl text-gray-600 mb-16 text-center max-w-3xl mx-auto"
          >
            {subtitle}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, index) => {
            const IconComponent = iconMap[platform.icon] || Globe;

            return (
              <Link
                key={index}
                href={platform.link}
                className="download-card group relative bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {platform.badge && (
                  <div className="absolute -top-3 -right-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    {platform.badge}
                  </div>
                )}

                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>

                {/* Platform Name */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {platform.platform}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {platform.description}
                </p>

                {/* Download Button / Store Badge */}
                {platform.icon === "apple" ? (
                  <div className="mt-2">
                    <img
                      src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83&amp;releaseDate=1631750400"
                      alt="Download on the App Store"
                      className="h-10 w-auto group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : platform.icon === "android" ? (
                  <div className="mt-2">
                    <img
                      src="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png"
                      alt="Get it on Google Play"
                      className="h-14 w-auto group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <span className="text-blue-600 font-semibold text-sm group-hover:text-blue-700">
                      {platform.icon === "web" ? "Open web" : "Download now"}
                    </span>
                    <svg
                      className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform duration-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 text-sm">
            All downloads are free and secure. WasaaChat works across all your devices.
          </p>
        </div>
      </div>
    </section>
  );
}
