"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";

export function Skills() {
  // Split skills into three arrays varying somewhat in length for visual interest
  const breakPoint1 = Math.floor(portfolioContent.skills.length / 3);
  const breakPoint2 = Math.floor(portfolioContent.skills.length * 2 / 3);
  
  const skillGroups = [
    portfolioContent.skills.slice(0, breakPoint1 + 1),
    portfolioContent.skills.slice(breakPoint1 + 1, breakPoint2 + 1),
    portfolioContent.skills.slice(breakPoint2 + 1)
  ];

  return (
    <Section id="skills" className="bg-white overflow-hidden py-24 md:py-32 border-b border-gray-100">
      <div className="text-center mb-16 md:mb-24">
        <FloatingElement direction="up" delay={0.2}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c1c1c] mb-4 uppercase tracking-tight">
            Capabilities
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A dynamic intersection of strategy, communication, and creative execution.
          </p>
        </FloatingElement>
      </div>

      <div className="flex flex-col gap-6 md:gap-8 max-w-5xl mx-auto w-full relative">
        {/* Ambient subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-lg bg-red-50 rounded-full blur-[100px] opacity-50 pointer-events-none" />

        {skillGroups.map((group, groupIndex) => (
          <div 
            key={groupIndex}
            className={`flex flex-wrap gap-3 md:gap-4 w-full justify-center ${
              groupIndex === 1 ? 'px-4 md:px-12' : (groupIndex === 2 ? 'px-8 md:px-24' : '')
            }`}
          >
            {group.map((skill, index) => (
              <FloatingElement
                key={index}
                direction={index % 2 === 0 ? "up" : "down"}
                delay={0.1 * index + (groupIndex * 0.2)}
                distance={30}
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    backgroundColor: "#1c1c1c",
                    color: "#ffffff"
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  className="px-6 py-4 md:px-8 md:py-5 bg-white border border-gray-200 rounded-full text-[#1c1c1c] font-medium text-sm md:text-base  whitespace-nowrap shadow-sm hover:shadow-xl cursor-default transition-colors duration-300"
                >
                  {skill}
                </motion.div>
              </FloatingElement>
            ))}
          </div>
        ))}
      </div>

      {/* Languages Section - Integrated compactly */}
      <div className="max-w-4xl mx-auto mt-32 text-center">
         <FloatingElement direction="up" delay={0.4}>
          <h3 className="text-xl md:text-2xl font-bold text-[#1c1c1c] mb-8 uppercase tracking-widest">
            Languages
          </h3>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            {portfolioContent.languages.map((lang, index) => (
              <div key={index} className="flex flex-col items-center group">
                <span className="text-lg font-medium text-[#1c1c1c] group-hover:text-[#d92027] transition-colors mb-1">
                  {lang.name}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </FloatingElement>
      </div>
    </Section>
  );
}
