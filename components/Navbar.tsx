"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { getNavigation } from "@/lib/cms";
import MotionButton from "@/components/ui/motion-button";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const navigation = getNavigation();
  const isHomepage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const headerClasses = isHomepage && !isScrolled
    ? "sticky top-0 z-50 bg-transparent transition-all duration-300"
    : "sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 transition-all duration-300";

  return (
    <header className={headerClasses}>
      <nav className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 transition-transform group-hover:scale-110">
              <Image
                src="/logo.svg"
                alt="WasaaChat Logo"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition">
              WasaaChat
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.main.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="text-sm leading-5 font-normal hover:text-blue-600 transition"
                style={{
                  fontFamily: '"Optimistic VF", Montserrat, Helvetica, Arial, "Noto Sans", sans-serif',
                  color: 'rgb(10, 19, 23)',
                }}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/download">
              <MotionButton label="Get Started" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="flex flex-col space-y-4">
              {navigation.main.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="text-sm leading-5 font-normal hover:text-blue-600 transition"
                  style={{
                    fontFamily: '"Optimistic VF", Montserrat, Helvetica, Arial, "Noto Sans", sans-serif',
                    color: 'rgb(10, 19, 23)',
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/download"
                onClick={() => setMobileMenuOpen(false)}
              >
                <MotionButton label="Get Started" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
