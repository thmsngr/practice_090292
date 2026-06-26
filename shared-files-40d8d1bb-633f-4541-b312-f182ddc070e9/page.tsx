"use client";
import { useEffect, useRef } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const portfolioItems = [
  { title: "Studio Release", category: "Heavyweight Fleece", id: "01", image: "/assets/folded-shirts-stack.png" },
  { title: "Core Hoodie", category: "Heavyweight Fleece", id: "02", image: "/assets/hoodie-grey.png" },
  { title: "Essential Tee", category: "Core Silhouette", id: "03", image: "/assets/tshirt-black.png" },
  { title: "Structured 6-Panel", category: "Headwear Program", id: "04", image: "/assets/cap-black.png" },
  { title: "Luxury Packaging", category: "Brand Experience", id: "05", image: "/assets/packaging-box.png" },
  { title: "Woven Identification", category: "Detail Engineering", id: "06", image: "/assets/woven-label.png" },
];

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Infinite Marquee for the Showcase
      const marquee = showcaseRef.current;
      if (marquee) {
        const items = marquee.children[0] as HTMLElement;
        if (items) {
          const totalWidth = items.scrollWidth;
          gsap.to(items, {
            x: -totalWidth / 2,
            duration: 40,
            ease: "none",
            repeat: -1,
          });
        }
      }

      // Scroll-triggered section reveals - fade up
      const sections = gsap.utils.toArray<HTMLElement>("section");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen" ref={mainRef}>
      <Navbar />
      <Hero />

      {/* Portfolio Grid */}
      <section className="py-48 bg-brand-black text-brand-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="mb-32">
            <p className="text-[10px] uppercase font-mono tracking-[0.5em] text-white/40 mb-6">Recent Work</p>
            <h2 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase">
              Portfolio<span className="text-brand-orange">.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 bg-white/5">
            {portfolioItems.map((item) => (
              <div
                key={item.id}
                className="aspect-[3/4] bg-brand-black overflow-hidden group cursor-pointer relative border-r border-white/5 last:border-r-0 md:even:border-r-0 lg:even:border-r lg:nth-3n:border-r-0"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-brand-orange/0 group-hover:bg-brand-orange/10 transition-colors z-10 duration-500" />
                <div className="absolute bottom-10 left-10 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/70 mb-2">
                    {item.category} — {item.id}
                  </p>
                  <h3 className="text-2xl font-black uppercase tracking-tighter">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* Visual Showcase (Marquee) */}
      <section className="py-48 bg-brand-black text-brand-white overflow-hidden">
        <div className="container mx-auto px-6 mb-32 text-center">
          <p className="text-[10px] uppercase font-mono tracking-[0.5em] text-white/40 mb-6">
            Production Quality
          </p>
          <h2 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase">
            The Showcase<span className="text-brand-orange">.</span>
          </h2>
        </div>
        <div className="relative overflow-hidden py-10" ref={showcaseRef}>
          <div className="flex gap-4 w-max">
            {[...portfolioItems, ...portfolioItems].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-[300px] md:w-[450px] aspect-[4/5] bg-brand-primary flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 relative group overflow-hidden"
              >
                <img
                  src={item.image}
                  alt="Apparel Detail"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-brand-orange/0 group-hover:bg-brand-orange/10 transition-colors duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      {/* CTA Section */}
      <section className="py-40 bg-brand-orange text-brand-white relative overflow-hidden">
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/5" />
        <div className="cta-content container mx-auto px-6 text-center relative z-10">
          <h2 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase mb-12">
            Let&apos;s build <br /> something worth <br /> carrying.
          </h2>
          <div>
            <Link href="/quote">
              <Button
                size="lg"
                className="bg-brand-primary text-brand-white hover:bg-brand-white hover:text-brand-primary transition-all px-12 h-20 text-[14px] uppercase tracking-[0.3em] font-black rounded-none"
              >
                Request a Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-20 bg-brand-white text-brand-primary border-t border-brand-gray">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <div className="flex flex-col leading-none mb-8">
              <span className="text-3xl font-black tracking-tighter">MESSENGERS</span>
              <span className="text-[12px] uppercase tracking-[0.2em] text-brand-primary/50">Creative Studio</span>
            </div>
            <p className="text-sm font-medium opacity-60 max-w-xs">
              &copy; 2025 MESSENGERS Creative Studio. <br /> All rights reserved. Created to Carry.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/work" className="hover:text-brand-orange transition-colors">Work</Link>
              <Link href="/services" className="hover:text-brand-orange transition-colors">Services</Link>
              <Link href="/process" className="hover:text-brand-orange transition-colors">Process</Link>
            </div>
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/instagram" className="hover:text-brand-orange transition-colors">Instagram</Link>
              <Link href="/linkedin" className="hover:text-brand-orange transition-colors">LinkedIn</Link>
              <Link href="/twitter" className="hover:text-brand-orange transition-colors">Twitter</Link>
            </div>
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
              <Link href="/privacy" className="hover:text-brand-orange transition-colors">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}