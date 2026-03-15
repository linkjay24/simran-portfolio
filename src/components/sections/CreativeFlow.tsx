"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";

export function CreativeFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const pathProgress = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  return (
    <Section id="process" className="bg-white overflow-hidden relative">
      <div className="text-center mb-20 md:mb-32">
        <FloatingElement direction="up" delay={0.2}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c1c1c] mb-4 uppercase">
            Creative Flow
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            The process of turning raw ideas into meaningful communication.
          </p>
        </FloatingElement>
      </div>

      <div ref={containerRef} className="relative max-w-4xl mx-auto">
        {/* Animated connecting line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-gray-100 rounded-full origin-top -translate-x-1/2 hidden md:block" />
        <motion.div 
          className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-[#d92027] rounded-full origin-top -translate-x-1/2 hidden md:block"
          style={{ scaleY: pathProgress }}
        />

        <div className="space-y-12 md:space-y-24">
          {portfolioContent.creativeFlow.map((step, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={index} 
                className="relative flex flex-col md:flex-row items-start md:items-center justify-between group"
              >
                {/* Timeline node */}
                <div className="absolute left-6 md:left-1/2 w-8 h-8 rounded-full bg-white border-4 border-[#1c1c1c] z-10 -translate-x-1/2 group-hover:border-[#d92027] transition-colors duration-300 hidden md:block" />
                <div className="absolute left-0 w-8 h-8 rounded-full bg-white border-4 border-[#1c1c1c] z-10 md:hidden mt-1 group-hover:border-[#d92027]" />

                {/* Content block left */}
                <div className={`w-full md:w-[45%] pl-12 md:pl-0 ${isEven ? "md:text-right md:pr-12" : "md:order-2 md:pl-12"}`}>
                  <FloatingElement 
                    direction={isEven ? "right" : "left"} 
                    delay={0.2}
                    className="bg-gray-50 p-6 md:p-8 rounded-[2rem] hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
                  >
                    <span 
                      className="text-5xl md:text-6xl font-black text-gray-200 block mb-4"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {step.step}
                    </span>
                    <h3 className="text-xl md:text-2xl font-bold text-[#1c1c1c] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </FloatingElement>
                </div>

                {/* Empty block for spacing */}
                <div className={`hidden md:block w-full md:w-[45%] ${isEven ? "order-2" : ""}`} />
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
