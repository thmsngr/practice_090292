"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: "Brand Identity",
    description: "Visual systems built for longevity and impact.",
    icon: "01",
  },
  {
    title: "Apparel Production",
    description: "Premium screen printing and custom embroidery.",
    icon: "02",
  },
  {
    title: "Creative Direction",
    description: "Strategic guidance for modern lifestyle brands.",
    icon: "03",
  },
  {
    title: "Web Design",
    description: "Digital experiences that feel as tactile as print.",
    icon: "04",
  },
  {
    title: "Packaging Design",
    description: "Meticulous unboxing experiences and custom boxes.",
    icon: "05",
  },
  {
    title: "Fulfillment",
    description: "Global logistics for high-demand merch programs.",
    icon: "06",
  },
];

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title reveal
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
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

      // Cards staggered reveal
      const validCards = cardRefs.current.filter(Boolean);
      gsap.fromTo(
        validCards,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-48 bg-brand-white text-brand-primary">
      <div className="container mx-auto px-6">
        <div className="mb-32">
          <p className="text-[10px] uppercase tracking-[0.5em] text-brand-primary/40 mb-6">
            Expertise
          </p>
          <h2
            ref={titleRef}
            className="text-[10vw] md:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase"
          >
            Services<span className="text-brand-orange">.</span>
          </h2>
        </div>
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => { cardRefs.current[index] = el; }}
              className="group relative border border-brand-gray p-12 aspect-square flex flex-col justify-between hover:bg-brand-primary hover:text-brand-white transition-colors duration-500 cursor-default overflow-hidden"
            >
              {/* Hover fill effect */}
              <div className="absolute inset-0 bg-brand-primary transform -translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" />

              <span className="relative z-10 text-[10px] font-mono font-bold uppercase tracking-widest text-brand-orange">
                {service.icon}
              </span>
              <div className="relative z-10">
                <h3 className="text-3xl font-black uppercase mb-4 tracking-tighter leading-none">
                  {service.title}
                </h3>
                <p className="text-sm font-medium leading-relaxed opacity-60 group-hover:opacity-80 transition-opacity duration-500">
                  {service.description}
                </p>
              </div>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-brand-orange/0 group-hover:border-brand-orange transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}