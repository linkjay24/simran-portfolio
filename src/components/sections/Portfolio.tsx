"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { ArrowUpRight } from "lucide-react";

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPortfolio = activeCategory === "All" 
    ? portfolioContent.portfolio 
    : portfolioContent.portfolio.filter(item => item.category === activeCategory);

  return (
    <Section id="portfolio" className="bg-[#121212] text-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <FloatingElement direction="up" delay={0.2} className="md:max-w-xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 uppercase">
            Selected Work
          </h2>
          <p className="text-gray-400 text-lg">
            A curation of projects spanning strategy, visual design, news media, and storytelling.
          </p>
        </FloatingElement>

        <FloatingElement direction="left" delay={0.3}>
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 md:justify-end">
            {portfolioContent.portfolioCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-[#d92027] text-white"
                    : "bg-white/10 text-gray-300 hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </FloatingElement>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredPortfolio.map((project, index) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              key={project.id}
              className="group relative rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 aspect-[4/5] flex flex-col"
            >
              {/* Image Container */}
              <div className="relative flex-1 bg-white/5 overflow-hidden flex items-center justify-center p-8">
                {/* Fallback pattern until real images are added */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-[#121212] to-[#121212]" />
                <span className="text-gray-500 font-medium tracking-wide z-10 text-center">
                  [ {project.imagePlaceholder} ]
                </span>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                  <a 
                    href={project.link}
                    className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                  >
                    <ArrowUpRight size={28} />
                  </a>
                </div>
              </div>

              {/* Text Container */}
              <div className="p-6 md:p-8 bg-gradient-to-t from-black/80 to-transparent relative z-30 transform group-hover:-translate-y-2 transition-transform duration-300 pointer-events-none">
                <span className="text-[#d92027] text-xs font-bold tracking-widest uppercase mb-2 block">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>

              {/* Make entire card clickable */}
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 z-40"
                aria-label={`View project: ${project.title}`}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
