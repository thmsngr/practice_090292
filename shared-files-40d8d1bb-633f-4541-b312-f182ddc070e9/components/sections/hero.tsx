"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Title letter-by-letter stagger
      const titleChars = titleRef.current?.querySelectorAll(".char");
      if (titleChars?.length) {
        tl.fromTo(
          titleChars,
          { y: 120, opacity: 0, rotateX: -30 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1,
            stagger: 0.04,
            ease: "power4.out",
          }
        );
      } else {
        tl.fromTo(
          titleRef.current,
          { y: 80, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 }
        );
      }

      // Subtitle
      tl.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        "-=0.4"
      );

      // Buttons
      tl.fromTo(
        buttonsRef.current?.children || [],
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.15 },
        "-=0.3"
      );

      // Background image reveal
      tl.fromTo(
        bgRef.current,
        { scale: 1.3, opacity: 0 },
        { scale: 1, opacity: 0.08, duration: 1.8, ease: "power2.out" },
        "-=0.8"
      );

      // Parallax background on scroll
      gsap.to(bgRef.current, {
        y: "20%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-brand-white"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl">
          <h1
            ref={titleRef}
            className="text-[12vw] md:text-[10vw] font-black leading-[0.85] tracking-tighter text-brand-primary overflow-hidden"
          >
            <span className="inline-block overflow-hidden">
              <span className="char inline-block">C</span>
              <span className="char inline-block">R</span>
              <span className="char inline-block">E</span>
              <span className="char inline-block">A</span>
              <span className="char inline-block">T</span>
              <span className="char inline-block">E</span>
              <span className="char inline-block">D</span>
            </span>{" "}
            <span className="inline-block overflow-hidden">
              <span className="char inline-block">T</span>
              <span className="char inline-block">O</span>
            </span>{" "}
            <span className="inline-block overflow-hidden">
              <span className="char inline-block">C</span>
              <span className="char inline-block">A</span>
              <span className="char inline-block">R</span>
              <span className="char inline-block">R</span>
              <span className="char inline-block">Y</span>
            </span>
            <span className="text-brand-orange">.</span>
          </h1>
          <div className="mt-12 flex flex-col md:flex-row md:items-end gap-12">
            <p
              ref={subtitleRef}
              className="text-xl md:text-2xl font-medium max-w-md leading-tight text-brand-primary/80"
            >
              We build brands people wear. Modern creative production for the
              future of apparel.
            </p>
            <div ref={buttonsRef} className="flex gap-4">
              <Link href="/quote">
                <Button
                  size="lg"
                  className="rounded-none bg-brand-primary text-brand-white hover:bg-brand-orange transition-colors px-8 h-14 text-[11px] uppercase tracking-widest font-mono font-bold"
                >
                  Request a Quote
                </Button>
              </Link>
              <Link href="/work">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-none border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-white transition-all px-8 h-14 text-[11px] uppercase tracking-widest font-mono font-bold"
                >
                  View Work
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative background image with parallax */}
      <div
        ref={bgRef}
        className="absolute top-0 right-0 w-1/2 h-full -z-0 hidden lg:block"
      >
        <img
          src="/assets/folded-shirts-stack.png"
          alt="Premium Apparel Production"
          className="w-full h-[120%] object-cover grayscale"
          loading="eager"
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] text-brand-primary/40 font-bold">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-6 bg-brand-primary/30"
        />
      </motion.div>
    </section>
  );
}