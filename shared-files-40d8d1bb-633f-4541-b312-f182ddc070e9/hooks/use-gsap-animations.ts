"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Scroll-triggered parallax effect on an element
 */
export function useParallax(speed: number = 0.5) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: `${speed * 100}px`,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [speed]);

  return ref;
}

/**
 * Fade-in-up reveal triggered by scroll
 */
export function useReveal(direction: "up" | "down" | "left" | "right" = "up", delay: number = 0) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const offsets: Record<string, { x: number; y: number }> = {
      up: { x: 0, y: 60 },
      down: { x: 0, y: -60 },
      left: { x: 60, y: 0 },
      right: { x: -60, y: 0 },
    };

    const offset = offsets[direction];

    gsap.set(el, { opacity: 0, x: offset.x, y: offset.y });

    const ctx = gsap.context(() => {
      gsap.to(el, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 1.2,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [direction, delay]);

  return ref;
}

/**
 * Staggered reveal for a list of children
 */
export function useStaggerReveal(staggerAmount: number = 0.1, delay: number = 0) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const children = container.children;
    if (!children.length) return;

    gsap.set(children, { opacity: 0, y: 40 });

    const ctx = gsap.context(() => {
      gsap.to(children, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: staggerAmount,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [staggerAmount, delay]);

  return containerRef;
}

/**
 * Counter animation for numbers
 */
export function useCountUp(end: number, duration: number = 2, triggerOnce: boolean = true) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ctx = gsap.context(() => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: end,
        duration,
        ease: "power2.out",
        onUpdate: () => {
          el!.textContent = Math.floor(obj.val).toString();
        },
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: triggerOnce ? "play none none none" : "play none none reverse",
        },
      });
    });

    return () => ctx.revert();
  }, [end, duration, triggerOnce]);

  return ref;
}

/**
 * Horizontal marquee scroll
 */
export function useMarquee(direction: "left" | "right" = "left", speed: number = 30) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const width = el.scrollWidth / 2;
      gsap.to(el, {
        x: direction === "left" ? -width : 0,
        ease: "none",
        duration: speed,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, [direction, speed]);

  return ref;
}

/**
 * Magnetic hover effect for buttons/links
 */
export function useMagneticHover() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      el.addEventListener("mousemove", (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        gsap.to(el, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.4,
          ease: "power2.out",
        });
      });

      el.addEventListener("mouseleave", () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1, 0.3)",
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return ref;
}