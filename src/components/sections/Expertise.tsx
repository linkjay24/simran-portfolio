"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { Sparkles, BarChart, PenTool, LayoutTemplate, Lightbulb, Users, Globe, Palette } from "lucide-react";

export function Expertise() {
  const icons = [
    <Sparkles key="1" className="w-6 h-6 text-[#d92027]" />,
    <PenTool key="2" className="w-6 h-6 text-[#d92027]" />,
    <LayoutTemplate key="3" className="w-6 h-6 text-[#d92027]" />,
    <Globe key="4" className="w-6 h-6 text-[#d92027]" />,
    <Lightbulb key="5" className="w-6 h-6 text-[#d92027]" />,
    <Users key="6" className="w-6 h-6 text-[#d92027]" />,
    <BarChart key="7" className="w-6 h-6 text-[#d92027]" />,
    <Palette key="8" className="w-6 h-6 text-[#d92027]" />,
  ];

  return (
    <Section id="expertise" className="bg-[#f5f5f5]">
      <div className="text-center mb-16 md:mb-24">
        <FloatingElement direction="up" delay={0.2}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c1c1c] mb-4 uppercase tracking-tight">
            What I Do
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            My core strengths and areas of expertise across communication, strategy, and design.
          </p>
        </FloatingElement>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioContent.expertise.map((skill, index) => (
          <FloatingElement
            key={index}
            direction="up"
            delay={0.1 * index}
            className="h-full"
          >
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl transition-all duration-300 h-full border border-gray-100 flex flex-col group"
            >
              <div className="mb-6 p-4 bg-red-50 rounded-2xl w-fit group-hover:bg-[#1c1c1c] transition-colors duration-300">
                {/* Clone icon with distinct color on hover if needed, or stick to CSS */}
                <div className="group-hover:text-white transition-colors duration-300">
                  {icons[index % icons.length]}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-[#1c1c1c] mb-3 transition-colors duration-300">
                {skill.title}
              </h3>
              
              <p className="text-gray-500 text-sm leading-relaxed mt-auto">
                {skill.description}
              </p>
            </motion.div>
          </FloatingElement>
        ))}
      </div>
    </Section>
  );
}
