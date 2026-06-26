"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show/hide based on scroll direction
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      // Background changes after threshold
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    gsap.to(header, {
      y: isVisible ? 0 : -120,
      duration: 0.5,
      ease: "power3.out",
    });
  }, [isVisible]);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        isScrolled || !isHome
          ? "bg-brand-white/90 backdrop-blur-md border-b border-brand-gray/50"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-6 flex justify-between items-center">
        <Link href="/" className="group">
          <div className="flex flex-col leading-none">
            <span
              className="text-2xl font-black tracking-tighter text-brand-primary"
            >
              MESSENGERS
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.2em] text-brand-primary/70"
            >
              Creative Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div
          className="hidden md:flex gap-12 text-[11px] uppercase tracking-[0.2em] font-bold text-brand-primary"
        >
          <Link
            href="/work"
            className="relative hover:text-brand-orange transition-colors duration-300 group"
          >
            Work
            <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/services" className="relative hover:text-brand-orange transition-colors duration-300 group">
            Services
            <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="/process" className="relative hover:text-brand-orange transition-colors duration-300 group">
            Process
            <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-brand-orange transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link
            href="/quote"
            className="text-brand-orange font-black hover:text-brand-orange/80 transition-colors relative group"
          >
            Request a Quote
            <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-brand-orange" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden uppercase text-[11px] tracking-widest font-bold text-brand-primary"
        >
          {isMenuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-brand-white border-t border-brand-gray">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
            <Link
              href="/work"
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-tighter hover:text-brand-orange transition-colors"
            >
              Work
            </Link>
            <Link
              href="/services"
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-tighter hover:text-brand-orange transition-colors"
            >
              Services
            </Link>
            <Link
              href="/process"
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-tighter hover:text-brand-orange transition-colors"
            >
              Process
            </Link>
            <Link
              href="/quote"
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-tighter text-brand-orange"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}