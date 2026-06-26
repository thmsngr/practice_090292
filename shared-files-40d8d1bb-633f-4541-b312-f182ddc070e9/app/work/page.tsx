"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "@/components/layout/navbar";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  "All",
  "Branding",
  "Print",
  "Web",
  "Embroidery",
  "Apparel",
  "Photography",
  "Packaging",
];

const projects = [
  { title: "MESSENGERS Essentials", category: "Apparel", id: 1, img: "/assets/folded-shirts-stack.png" },
  { title: "Dark Series Cap", category: "Apparel", id: 2, img: "/assets/cap-black.png" },
  { title: "Core Fleece Hoodie", category: "Apparel", id: 3, img: "/assets/hoodie-grey.png" },
  { title: "Luxury Box Program", category: "Packaging", id: 4, img: "/assets/packaging-box.png" },
  { title: "Identity Woven Label", category: "Branding", id: 5, img: "/assets/woven-label.png" },
  { title: "Premium Cotton Tee", category: "Apparel", id: 6, img: "/assets/tshirt-black.png" },
  { title: "Ghost White Edition", category: "Apparel", id: 7, img: "/assets/tshirt-white.png" },
  { title: "Heavyweight Black Hoodie", category: "Apparel", id: 8, img: "/assets/hoodie-black.png" },
];

export default function WorkPage() {
  const [filter, setFilter] = useState("All");
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  // GSAP header reveal
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className="min-h-screen bg-brand-white text-brand-primary">
      <Navbar />
      <div className="container mx-auto px-6 pt-40 pb-20">
        {/* Header */}
        <div ref={headerRef} className="mb-20">
          <h1 className="text-[10vw] md:text-[8vw] font-black uppercase tracking-tighter leading-[0.8] mb-12">
            The Work<span className="text-brand-orange">.</span>
          </h1>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`relative px-6 py-3 text-[10px] uppercase tracking-widest font-mono font-bold transition-all duration-500 overflow-hidden ${
                  filter === cat
                    ? "text-brand-white"
                    : "text-brand-primary border border-brand-gray hover:border-brand-primary"
                }`}
              >
                {/* Background fill */}
                <span
                  className={`absolute inset-0 bg-brand-primary transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    filter === cat ? "scale-y-100" : "scale-y-0"
                  } origin-bottom`}
                />
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group cursor-pointer"
              >
                {/* Image container with overlay */}
                <div className="aspect-video bg-brand-black overflow-hidden mb-6 relative">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
                    loading="lazy"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-brand-orange/0 group-hover:bg-brand-orange/10 transition-colors duration-500" />

                  {/* View label on hover */}
                  <div className="absolute bottom-6 left-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[10px] uppercase tracking-widest text-white font-bold bg-brand-primary px-4 py-2 inline-block">
                      View Project →
                    </span>
                  </div>
                </div>

                {/* Project info */}
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-brand-orange font-mono font-bold mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-2xl font-black uppercase tracking-tighter">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-mono font-bold opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                    0{project.id}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-lg font-medium opacity-40">
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </main>
  );
}