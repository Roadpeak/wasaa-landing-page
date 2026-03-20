"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Copy, Check } from "lucide-react";
import type { DeveloperHeroSection } from "@/types/cms";

export default function DeveloperHero({ headline, subheadline, codeSnippet }: DeveloperHeroSection) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const codeRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (codeSnippet) {
      navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(headlineRef.current, {
        opacity: 0,
        y: 30,
        duration: 1,
      })
        .from(
          subheadlineRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          codeRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.4"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-6 py-24 md:py-32 lg:py-40 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 overflow-hidden"
    >
      {/* Grid background pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center">
          <h1
            ref={headlineRef}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            {headline}
          </h1>
          <p
            ref={subheadlineRef}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            {subheadline}
          </p>

          {/* Code snippet */}
          {codeSnippet && (
            <div ref={codeRef} className="max-w-2xl mx-auto">
              <div className="relative bg-gray-950 border border-gray-700 rounded-xl overflow-hidden shadow-2xl">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <span className="ml-auto text-xs text-gray-400 font-mono">Terminal</span>
                </div>

                {/* Code content */}
                <div className="relative p-6">
                  <code className="text-gray-100 font-mono text-sm md:text-base block">
                    <span className="text-green-400">$</span> {codeSnippet}
                  </code>

                  {/* Copy button */}
                  <button
                    onClick={handleCopy}
                    className="absolute top-4 right-4 p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors duration-200 group"
                    aria-label="Copy code"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-gray-400 group-hover:text-gray-200" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
