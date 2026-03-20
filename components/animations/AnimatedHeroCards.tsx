"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Apple, Smartphone, MessageCircle, DollarSign, Video, Wallet, Heart, ThumbsUp, ShoppingBag, User } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface CardData {
  image: string;
  alt: string;
}

interface AnimatedHeroCardsProps {
  headline: string;
  subheadline?: string;
  cta?: {
    label: string;
    link: string;
  };
  secondaryCta?: {
    label: string;
    link: string;
  };
  cards: CardData[];
}

export default function AnimatedHeroCards({
  headline,
  subheadline,
  cta,
  secondaryCta,
  cards,
}: AnimatedHeroCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const floatingIconsRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cardElements = cardsRef.current?.querySelectorAll(".hero-card");

      if (!cardElements) return;

      // Card positions and rotations (5 cards)
      const xPositions = [-220, -120, 0, 120, 220];
      const rotations = [-10, -5, 0, 5, 10];
      const scales = [0.9, 0.95, 1, 0.95, 0.9];
      const zIndexes = [2, 3, 5, 3, 2];

      // Create master timeline
      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      // Animate cards with stagger (cards start first)
      cardElements.forEach((card, index) => {
        const element = card as HTMLElement;

        // Set initial state
        gsap.set(element, {
          opacity: 0,
          y: 120,
          scale: 0.9,
          x: 0,
          rotation: 0,
        });

        // Animate to final position
        tl.to(
          element,
          {
            opacity: 1,
            y: 0,
            scale: scales[index] || 1,
            x: xPositions[index] || 0,
            rotation: rotations[index] || 0,
            zIndex: zIndexes[index] || 1,
            duration: 1.2,
            ease: "power4.out",
          },
          index * 0.12
        );
      });

      // Headline animation - delayed until cards begin
      tl.from(
        headlineRef.current,
        {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
        },
        0.3
      );

      // Subheadline animation
      tl.from(
        subheadlineRef.current,
        {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
        },
        0.6
      );

      // Button animations - fade + scale
      tl.from(
        ".hero-cta",
        {
          opacity: 0,
          scale: 0.95,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        },
        0.8
      );

      // Add floating idle animation to each card
      cardElements.forEach((card, index) => {
        const element = card as HTMLElement;
        const floatDuration = 2.5 + index * 0.2;
        const floatAmount = 10 + (index % 2) * 5;

        gsap.to(element, {
          y: `+=${floatAmount}`,
          duration: floatDuration,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.1,
        });
      });

      // Add hover interactions
      cardElements.forEach((card) => {
        const element = card as HTMLElement;
        const originalZIndex = element.style.zIndex;

        element.addEventListener("mouseenter", () => {
          gsap.to(element, {
            scale: 1.05,
            zIndex: 100,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        element.addEventListener("mouseleave", () => {
          gsap.to(element, {
            scale: element.dataset.originalScale || 1,
            zIndex: originalZIndex,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        // Store original scale for reset
        element.dataset.originalScale = element.style.transform.match(/scale\(([^)]+)\)/)?.[1] || "1";
      });

      // Scroll-triggered parallax effect
      cardElements.forEach((card, index) => {
        const element = card as HTMLElement;
        const parallaxAmount = (index - 2) * 30; // Center card moves least
        const rotationAmount = (index - 2) * 2;

        gsap.to(element, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
          y: parallaxAmount,
          rotation: `+=${rotationAmount}`,
          ease: "none",
        });
      });

      // Mouse move tilt interaction
      const handleMouseMove = (e: MouseEvent) => {
        if (!cardsRef.current) return;

        const rect = cardsRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        // Calculate tilt amounts (subtle effect)
        const tiltX = (mouseY / rect.height) * 10;
        const tiltY = (mouseX / rect.width) * -10;

        cardElements.forEach((card, index) => {
          const element = card as HTMLElement;
          const distance = Math.abs(index - 2); // Distance from center card
          const intensity = 1 - distance * 0.15; // Center cards move more

          gsap.to(element, {
            rotationX: tiltX * intensity,
            rotationY: tiltY * intensity,
            duration: 0.5,
            ease: "power2.out",
            transformPerspective: 1000,
          });
        });
      };

      const handleMouseLeave = () => {
        cardElements.forEach((card) => {
          gsap.to(card, {
            rotationX: 0,
            rotationY: 0,
            duration: 0.5,
            ease: "power2.out",
          });
        });
      };

      containerRef.current?.addEventListener("mousemove", handleMouseMove);
      containerRef.current?.addEventListener("mouseleave", handleMouseLeave);

      // Animate floating icons around hero image with enhanced GSAP
      const floatingIcons = floatingIconsRef.current?.querySelectorAll(".floating-icon");
      if (floatingIcons) {
        // Create master timeline for entrance
        const entranceTl = gsap.timeline({ delay: 0.3 });

        // Staggered entrance with different animations per icon
        floatingIcons.forEach((icon, index) => {
          const element = icon as HTMLElement;

          // Different entrance effects based on position
          const directions = [
            { x: -100, y: -100, rotation: -180 }, // from top-left
            { x: 100, y: -100, rotation: 180 },   // from top-right
            { x: -100, y: 0, rotation: -90 },     // from left
            { x: -100, y: 100, rotation: -180 },  // from bottom-left
            { x: 100, y: 100, rotation: 180 },    // from bottom-right
            { x: 100, y: 0, rotation: 90 },       // from right
          ];

          const dir = directions[index] || { x: 0, y: -100, rotation: 0 };

          // Entrance animation
          entranceTl.from(
            element,
            {
              x: dir.x,
              y: dir.y,
              rotation: dir.rotation,
              opacity: 0,
              scale: 0,
              duration: 1.2,
              ease: "back.out(2)",
            },
            index * 0.12
          );
        });

        // Continuous floating and effects for each icon
        floatingIcons.forEach((icon, index) => {
          const element = icon as HTMLElement;
          const floatDuration = 2.5 + (index % 3) * 0.5;
          const floatAmountY = 20 + (index % 2) * 15;
          const floatAmountX = 15 + (index % 3) * 8;

          // Create individual timeline for each icon
          const iconTl = gsap.timeline({ delay: 1.5 + index * 0.1 });

          // Vertical floating with elastic feel
          iconTl.to(element, {
            y: `+=${floatAmountY}`,
            duration: floatDuration,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }, 0);

          // Horizontal drift
          iconTl.to(element, {
            x: `+=${floatAmountX}`,
            duration: floatDuration * 1.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }, 0);

          // Rotation animation
          iconTl.to(element, {
            rotation: `+=${(index % 2 === 0 ? 1 : -1) * 15}`,
            duration: floatDuration * 2.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          }, 0);

          // Pulsing scale animation
          iconTl.to(element, {
            scale: 1.15,
            duration: floatDuration * 1.2,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
          }, 0);

          // Add glow effect animation
          gsap.to(element, {
            boxShadow: "0 0 30px rgba(255, 255, 255, 0.6)",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
            delay: 1.5 + index * 0.3,
          });
        });

        // Add mouse interaction effects
        floatingIcons.forEach((icon) => {
          const element = icon as HTMLElement;

          element.addEventListener("mouseenter", () => {
            gsap.to(element, {
              scale: 1.3,
              rotation: "+=20",
              duration: 0.4,
              ease: "back.out(2)",
            });
          });

          element.addEventListener("mouseleave", () => {
            gsap.to(element, {
              scale: 1,
              duration: 0.4,
              ease: "back.out(2)",
            });
          });
        });
      }

      // Animate hero image entrance
      if (heroImageRef.current) {
        const heroImage = heroImageRef.current;

        // World-class entrance animation
        const heroTl = gsap.timeline({ delay: 0.1 });

        heroTl
          .from(heroImage, {
            opacity: 0,
            scale: 0.6,
            y: 50,
            rotationY: -25,
            transformPerspective: 1000,
            duration: 1.4,
            ease: "power4.out",
          })
          .to(heroImage, {
            scale: 1,
            rotationY: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
          }, "-=0.6");

        // Subtle continuous animation
        gsap.to(heroImage, {
          y: -10,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.5,
        });

        // Add 3D tilt on mouse move
        heroImage.addEventListener("mousemove", (e) => {
          const rect = heroImage.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const mouseX = e.clientX - centerX;
          const mouseY = e.clientY - centerY;

          const tiltX = (mouseY / rect.height) * -8;
          const tiltY = (mouseX / rect.width) * 8;

          gsap.to(heroImage, {
            rotationX: tiltX,
            rotationY: tiltY,
            transformPerspective: 1000,
            duration: 0.5,
            ease: "power2.out",
          });
        });

        heroImage.addEventListener("mouseleave", () => {
          gsap.to(heroImage, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.6,
            ease: "power2.out",
          });
        });

        // Hover scale effect
        heroImage.addEventListener("mouseenter", () => {
          gsap.to(heroImage, {
            scale: 1.05,
            duration: 0.6,
            ease: "power2.out",
          });
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative px-6 py-20 md:py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 overflow-hidden min-h-screen flex items-center"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <div className="text-left">
            <h1
              ref={headlineRef}
              className="text-4xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight"
              style={{
                fontFeatureSettings: '"ss01", "ss02"',
                letterSpacing: "-0.02em",
              }}
              dangerouslySetInnerHTML={{ __html: headline }}
            />
            {subheadline && (
              <p
                ref={subheadlineRef}
                className="text-xl md:text-2xl lg:text-3xl text-gray-600 mb-10 font-medium leading-relaxed"
              >
                {subheadline}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-5">
              {cta && (
                <Link
                  href={cta.link}
                  className="hero-cta inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-bold text-base rounded-2xl hover:bg-gray-900 transition-colors shadow-2xl hover:shadow-gray-500/50"
                >
                  <Smartphone className="w-5 h-5 text-white" />
                  {cta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.link}
                  className="hero-cta inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-bold text-base rounded-2xl border-2 border-black hover:bg-gray-50 transition-colors shadow-2xl hover:shadow-gray-500/30"
                >
                  <Apple className="w-5 h-5 text-black" />
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          </div>

          {/* Right: Phone mockup with chat screen */}
          <div
            ref={heroImageRef}
            className="relative w-full h-[400px] lg:h-[480px] flex items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Phone Frame */}
            <div className="relative w-[220px] h-[440px] lg:w-[260px] lg:h-[520px] bg-gray-900 rounded-[2.5rem] p-2.5 shadow-2xl border-6 border-gray-800">
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 rounded-b-xl z-20"></div>

              {/* Phone screen */}
              <div className="relative w-full h-full bg-white rounded-[2rem] overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-3 py-3 flex items-center gap-2">
                  <button className="text-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-2 flex-1">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-xs">wasaa user</div>
                      <div className="text-blue-100 text-[10px]">Online</div>
                    </div>
                  </div>
                  <button className="text-white">
                    <Video className="w-4 h-4" />
                  </button>
                </div>

                {/* Chat Messages */}
                <div className="p-3 space-y-3 bg-gray-50 h-[calc(100%-7rem)] overflow-y-auto">
                  {/* Received message */}
                  <div className="flex gap-1.5 items-end">
                    <div className="bg-white rounded-xl rounded-bl-sm px-3 py-2 shadow-sm max-w-[75%]">
                      <p className="text-gray-800 text-xs">Hey! Have you tried WasaaChat yet?</p>
                      <span className="text-[10px] text-gray-400 mt-0.5 block">10:30 AM</span>
                    </div>
                  </div>

                  {/* Sent message */}
                  <div className="flex gap-1.5 items-end justify-end">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl rounded-br-sm px-3 py-2 shadow-sm max-w-[75%]">
                      <p className="text-white text-xs">Yes! It&apos;s amazing! 🚀</p>
                      <span className="text-[10px] text-blue-100 mt-0.5 block">10:31 AM</span>
                    </div>
                  </div>

                  {/* Received message */}
                  <div className="flex gap-1.5 items-end">
                    <div className="bg-white rounded-xl rounded-bl-sm px-3 py-2 shadow-sm max-w-[75%]">
                      <p className="text-gray-800 text-xs">The payments feature is so smooth!</p>
                      <span className="text-[10px] text-gray-400 mt-0.5 block">10:32 AM</span>
                    </div>
                  </div>

                  {/* Sent message with payment */}
                  <div className="flex gap-1.5 items-end justify-end">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl rounded-br-sm px-3 py-2 shadow-sm max-w-[75%]">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <Wallet className="w-3 h-3 text-white" />
                        <span className="text-white font-semibold text-xs">Sent $25.00</span>
                      </div>
                      <p className="text-white text-xs">Here&apos;s that money I owe you!</p>
                      <span className="text-[10px] text-blue-100 mt-0.5 block">10:33 AM</span>
                    </div>
                  </div>

                  {/* Received message */}
                  <div className="flex gap-1.5 items-end">
                    <div className="bg-white rounded-xl rounded-bl-sm px-3 py-2 shadow-sm max-w-[75%]">
                      <p className="text-gray-800 text-xs">Thanks! Received instantly 💯</p>
                      <span className="text-[10px] text-gray-400 mt-0.5 block">10:33 AM</span>
                    </div>
                  </div>
                </div>

                {/* Message Input */}
                <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-3 py-2 flex items-center gap-2">
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    className="flex-1 bg-gray-100 rounded-full px-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
                    readOnly
                  />
                  <button className="bg-blue-500 text-white rounded-full p-1.5 hover:bg-blue-600">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Floating icons around phone */}
            <div ref={floatingIconsRef} className="absolute inset-0">
              {/* Chat icon */}
              <div className="floating-icon absolute top-[10%] left-[5%] w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>

              {/* Money icon */}
              <div className="floating-icon absolute top-[20%] right-[8%] w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <DollarSign className="w-7 h-7 text-white" />
              </div>

              {/* Reels/Video icon */}
              <div className="floating-icon absolute top-[45%] left-[2%] w-13 h-13 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                <Video className="w-6 h-6 text-white" />
              </div>

              {/* Wallet icon */}
              <div className="floating-icon absolute bottom-[15%] left-[10%] w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Wallet className="w-6 h-6 text-white" />
              </div>

              {/* Like icon */}
              <div className="floating-icon absolute bottom-[25%] right-[5%] w-11 h-11 bg-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <ThumbsUp className="w-5 h-5 text-white" />
              </div>

              {/* Love/Heart icon */}
              <div className="floating-icon absolute top-[60%] right-[12%] w-10 h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
            </div>
          </div>
        </div>

        {/* Cards container - below hero content */}
        <div
          ref={cardsRef}
          className="relative h-[400px] md:h-[500px] flex items-center justify-center mt-16 md:mt-24"
        >
          {cards.slice(0, 5).map((card, index) => (
            <div
              key={index}
              className="hero-card absolute w-[280px] md:w-[340px] h-[360px] md:h-[440px] rounded-2xl overflow-hidden shadow-xl cursor-pointer"
            >
              <div className="relative w-full h-full">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 280px, 340px"
                  priority={index < 3}
                />
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
