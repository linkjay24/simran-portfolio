"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";

export function Experience() {
  return (
    <Section id="experience" className="bg-[#f8f8f7]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8">
        
        {/* Left Column / Title */}
        <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
          <FloatingElement direction="right" delay={0.2}>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[#1c1c1c] mb-6 uppercase tracking-tight">
              Experience
            </h2>
            <p className="text-lg text-gray-500 max-w-sm">
              A history of operational support, brand development, and events management driving meaningful outcomes.
            </p>
            
            {/* Scroll indicator for desktop */}
            <div className="hidden lg:flex items-center gap-4 mt-24 text-gray-400">
              <span className="text-sm font-medium uppercase tracking-widest">Scroll to explore</span>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-px h-12 bg-gray-300"
              />
            </div>
          </FloatingElement>
        </div>

        {/* Right Column / Timeline */}
        <div className="lg:col-span-8 lg:pl-16 relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-4 bottom-4 w-px bg-gray-200 hidden md:block" />

          <div className="space-y-16">
            {portfolioContent.experience.map((exp, index) => (
              <div key={index} className="relative group">
                <FloatingElement direction="up" delay={0.1 * index}>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-12 relative">
                    
                    {/* Node marker */}
                    <div className="absolute -left-[5px] top-6 w-[11px] h-[11px] rounded-full bg-white border-[3px] border-gray-300 group-hover:border-[#d92027] group-hover:scale-150 transition-all duration-300 z-10 hidden md:block" />
                    
                    {/* Period Column */}
                    <div className="md:w-32 shrink-0 pt-2">
                      <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-gray-500 bg-gray-100 group-hover:bg-[#d92027] group-hover:text-white transition-colors duration-300">
                        {exp.period}
                      </span>
                    </div>

                    {/* Content Column */}
                    <div className="flex-1 bg-white p-8 rounded-[2rem] border border-transparent shadow-sm hover:shadow-xl hover:border-gray-100 transition-all duration-300 transformer group-hover:-translate-y-2">
                      <h3 className="text-2xl font-bold text-[#1c1c1c] mb-2">
                        {exp.role}
                      </h3>
                      <h4 className="text-lg font-medium text-gray-500 mb-6">
                        {exp.company}
                      </h4>
                      <p className="text-gray-600 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>

                  </div>
                </FloatingElement>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
