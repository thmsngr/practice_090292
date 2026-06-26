"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We audit your brand goals and define the strategic direction for your collection.",
    color: "#FF6A1A",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Meticulous design focused on typography, grid systems, and material selection.",
    color: "#FF6A1A",
  },
  {
    number: "03",
    title: "Produce",
    description:
      "In-house manufacturing using premium inks, threads, and high-quality garments.",
    color: "#FF6A1A",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Global fulfillment and logistical support to get your message into the world.",
    color: "#FF6A1A",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Timeline line fill
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );

      // Steps staggered reveal
      const validSteps = stepRefs.current.filter(Boolean);
      validSteps.forEach((step, index) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: step,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        // Number
        tl.fromTo(
          step?.querySelector(".step-number"),
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
        );

        // Title
        tl.fromTo(
          step?.querySelector(".step-title"),
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        );

        // Description
        tl.fromTo(
          step?.querySelector(".step-desc"),
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          "-=0.3"
        );

        // Dot indicator pulse
        tl.fromTo(
          step?.querySelector(".step-dot"),
          { scale: 0 },
          { scale: 1, duration: 0.4, ease: "back.out(2)" },
          "-=0.6"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-48 bg-brand-white text-brand-primary overflow-hidden relative"
    >
      <div className="container mx-auto px-6">
        <div className="mb-32 flex flex-col items-start">
          <p className="text-[10px] uppercase tracking-[0.5em] text-brand-primary/40 mb-6">
            Methodology
          </p>
          <h2
            ref={titleRef}
            className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase"
          >
            Process<span className="text-brand-orange">.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - runs behind steps */}
          <div className="absolute left-[18px] md:left-[18px] top-0 bottom-0 w-[1.5px] bg-brand-gray/50">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 w-full bg-brand-orange origin-top"
              style={{ height: "100%" }}
            />
          </div>

          <div className="space-y-0 pl-12 md:pl-12">
            {steps.map((step, index) => (
              <div
                key={index}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                className="group relative py-16 border-t border-brand-gray/30 hover:bg-brand-primary hover:text-brand-white transition-all duration-700 px-6 md:px-12 -mx-6 md:-mx-12"
              >
                {/* Timeline dot */}
                <div className="step-dot absolute -left-[29px] md:-left-[29px] top-[4.5rem] w-3 h-3 rounded-full bg-brand-orange border-2 border-brand-white z-10" />

                <div className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-4 md:gap-0">
                  <div className="md:col-span-1">
                    <span className="step-number text-brand-orange font-black text-xl inline-block font-mono">
                      {step.number}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="step-title text-4xl md:text-5xl font-black uppercase tracking-tighter">
                      {step.title}
                    </h3>
                  </div>
                  <div className="md:col-span-6 md:col-start-7">
                    <p className="step-desc text-lg md:text-xl font-medium leading-tight opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}