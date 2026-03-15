"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";

export function Education() {
  return (
    <Section id="education" className="bg-white">
      <div className="max-w-4xl mx-auto">
        <FloatingElement direction="up" delay={0.2} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c1c1c] mb-4 uppercase tracking-tight">
            Education & Certifications
          </h2>
        </FloatingElement>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioContent.education.map((edu, index) => (
            <FloatingElement 
              key={index}
              direction="up" 
              delay={0.1 * index}
            >
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100 h-full flex flex-col"
              >
                <div className="mb-4 flex justify-between items-start">
                  <span className="px-3 py-1 bg-[#d92027]/10 text-[#d92027] text-xs font-bold uppercase tracking-wider rounded-lg">
                    {edu.period}
                  </span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-[#1c1c1c] mb-2">
                  {edu.institution}
                </h3>
                <h4 className="text-lg text-gray-600 mb-6 font-medium">
                  {edu.degree}
                </h4>

                {edu.skillsGained && (
                  <div className="mt-auto pt-6 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-3">
                      Skills Gained
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.skillsGained.map((skill, sIdx) => (
                        <span 
                          key={sIdx}
                          className="px-3 py-1 bg-white text-gray-600 text-sm rounded-full border border-gray-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </FloatingElement>
          ))}
        </div>
      </div>
    </Section>
  );
}
