"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/navbar";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const showcaseTrackRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  // Marquee scroll animation
  useEffect(() => {
    const track = showcaseTrackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: "-50%",
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }, showcaseRef);

    return () => ctx.revert();
  }, []);

  // Portfolio section title reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        portfolioRef.current?.querySelector(".section-title"),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: portfolioRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, portfolioRef);

    return () => ctx.revert();
  }, []);

  // CTA section reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ctaRef.current?.querySelector(".cta-content"),
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ctaRef);

    return () => ctx.revert();
  }, []);

  // Footer reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        footerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen">
      <CustomCursor />
      <Navbar />
      <Hero />

      {/* Portfolio Section */}
      <section
        ref={portfolioRef}
        className="py-48 bg-brand-primary text-brand-white overflow-hidden"
      >
        <div className="container mx-auto px-6">
          <div className="mb-32">
            <p className="text-[10px] uppercase font-mono tracking-[0.5em] text-white/40 mb-6">
              Selected Works
            </p>
            <h2 className="section-title text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase">
              Portfolio<span className="text-brand-orange">.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0.5 bg-white/10">
            {[
              { id: 1, img: "/assets/folded-shirts-stack.png", label: "Manufacturing — 01", title: "Studio Release" },
              { id: 2, img: "/assets/tshirt-black.png", label: "Custom Apparel — 02", title: "Black Edition" },
              { id: 3, img: "/assets/hoodie-grey.png", label: "Heavyweight Fleece — 03", title: "Core Hoodie" },
              { id: 4, img: "/assets/cap-black.png", label: "Headwear Program — 04", title: "Structured 6-Panel" },
              { id: 5, img: "/assets/packaging-box.png", label: "Brand Experience — 05", title: "Luxury Packaging" },
              { id: 6, img: "/assets/woven-label.png", label: "Detail Engineering — 06", title: "Woven Identification" },
            ].map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="aspect-[3/4] bg-brand-black overflow-hidden group cursor-pointer relative border-r border-white/5 last:border-r-0 md:even:border-r-0 lg:even:border-r lg:nth-3n:border-r-0"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100 opacity-60 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-orange/0 group-hover:bg-brand-orange/10 transition-colors z-10 duration-500" />
                <div className="absolute bottom-10 left-10 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/70 mb-2">
                    {item.label}
                  </p>
                  <h3 className="text-2xl font-black uppercase tracking-tighter">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Services />

      {/* Apparel Showcase - Infinite Marquee */}
      <section
        ref={showcaseRef}
        className="py-48 bg-brand-black text-brand-white overflow-hidden"
      >
        <div className="container mx-auto px-6 mb-32 text-center">
          <p className="text-[10px] uppercase font-mono tracking-[0.5em] text-white/40 mb-6">
            Production Quality
          </p>
          <h2 className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase">
            The Showcase<span className="text-brand-orange">.</span>
          </h2>
        </div>

        <div className="relative overflow-hidden py-10">
          <div
            ref={showcaseTrackRef}
            className="flex gap-4 w-max"
          >
            {[
              "/public/assets/tshirt-black.png",
              "/public/assets/tshirt-white.png",
              "/public/assets/hoodie-grey.png",
              "/public/assets/hoodie-black.png",
              "/public/assets/cap-black.png",
              "/public/assets/packaging-box.png",
              "/public/assets/woven-label.png",
              "/public/assets/folded-shirts-stack.png",
              "/public/assets/tshirt-black.png",
              "/public/assets/tshirt-white.png",
              "/public/assets/hoodie-grey.png",
              "/public/assets/hoodie-black.png",
              "/public/assets/cap-black.png",
              "/public/assets/packaging-box.png",
              "/public/assets/woven-label.png",
              "/public/assets/folded-shirts-stack.png",
            ].map((img, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="w-[300px] md:w-[450px] aspect-[4/5] bg-brand-primary flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 relative group overflow-hidden"
              >
                <img
                  src={img.replace("/public", "")}
                  alt="Apparel Detail"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-orange/0 group-hover:bg-brand-orange/10 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      {/* Final CTA */}
      <section
        ref={ctaRef}
        className="py-40 bg-brand-orange text-brand-white relative overflow-hidden"
      >
        {/* Decorative elements */}
        <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white/5" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white/5" />

        <div className="cta-content container mx-auto px-6 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase mb-12"
          >
            Let&apos;s build <br /> something worth <br /> carrying.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="/quote">
              <Button
                size="lg"
                className="rounded-none bg-brand-primary text-brand-white hover:bg-brand-white hover:text-brand-primary transition-all px-12 h-20 text-[14px] uppercase tracking-[0.3em] font-black"
              >
                Request a Quote
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="py-20 bg-brand-white text-brand-primary border-t border-brand-gray"
      >
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <div className="flex flex-col leading-none mb-8">
              <span className="text-3xl font-black tracking-tighter">
                MESSENGERS
              </span>
              <span className="text-[12px] uppercase tracking-[0.2em] text-brand-primary/50">
                Creative Studio
              </span>
            </div>
            <p className="text-sm font-medium opacity-60 max-w-xs">
              © 2025 MESSENGERS Creative Studio. <br /> All rights reserved.
              Created to Carry.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/work" className="hover:text-brand-orange transition-colors">
                Work
              </Link>
              <Link href="/services" className="hover:text-brand-orange transition-colors">
                Services
              </Link>
              <Link href="/process" className="hover:text-brand-orange transition-colors">
                Process
              </Link>
            </div>
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/instagram" className="hover:text-brand-orange transition-colors">
                Instagram
              </Link>
              <Link href="/linkedin" className="hover:text-brand-orange transition-colors">
                LinkedIn
              </Link>
              <Link href="/twitter" className="hover:text-brand-orange transition-colors">
                Twitter
              </Link>
            </div>
            <div className="flex flex-col gap-4 text-[11px] uppercase tracking-widest font-bold">
              <Link href="/contact" className="hover:text-brand-orange transition-colors">
                Contact
              </Link>
              <Link href="/privacy" className="hover:text-brand-orange transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}