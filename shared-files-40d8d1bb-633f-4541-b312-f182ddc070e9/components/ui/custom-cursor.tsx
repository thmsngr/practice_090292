"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    // Hide default cursor on the whole document
    document.body.style.cursor = "none";

    const ctx = gsap.context(() => {
      const pos = { x: 0, y: 0 };
      const mouse = { x: 0, y: 0 };

      const onMouseMove = (e: MouseEvent) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      };

      gsap.ticker.add(() => {
        pos.x += (mouse.x - pos.x) * 0.15;
        pos.y += (mouse.y - pos.y) * 0.15;

        gsap.set(cursor, { x: mouse.x - 4, y: mouse.y - 4 });
        gsap.set(follower, { x: pos.x - 20, y: pos.y - 20 });
      });

      window.addEventListener("mousemove", onMouseMove);

      // Hover effects on interactive elements
      const hoverTargets = document.querySelectorAll(
        "a, button, [data-cursor-hover]"
      );

      const onHover = () => {
        gsap.to(cursor, { scale: 2, opacity: 0.3, duration: 0.3 });
        gsap.to(follower, { scale: 1.5, borderColor: "#FF6A1A", duration: 0.3 });
      };

      const onLeave = () => {
        gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
        gsap.to(follower, { scale: 1, borderColor: "#111111", duration: 0.3 });
      };

      hoverTargets.forEach((el) => {
        el.addEventListener("mouseenter", onHover);
        el.addEventListener("mouseleave", onLeave);
      });

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        hoverTargets.forEach((el) => {
          el.removeEventListener("mouseenter", onHover);
          el.removeEventListener("mouseleave", onLeave);
        });
        document.body.style.cursor = "auto";
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-brand-primary hidden lg:block"
        style={{ transform: "translateZ(0)" }}
      />
      {/* Follower ring */}
      <div
        ref={followerRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-10 w-10 rounded-full border border-brand-primary hidden lg:block"
        style={{ transform: "translateZ(0)" }}
      />
    </>
  );
}