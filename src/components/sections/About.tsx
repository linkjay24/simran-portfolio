"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";

export function About() {
  return (
    <Section id="about" className="bg-[#1c1c1c] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Large Decorative Text */}
        <div className="lg:col-span-5 relative hidden lg:block">
          <FloatingElement direction="left" delay={0.2}>
            <div 
              className="text-[150px] font-bold leading-none text-white/5 uppercase select-none"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              ABOUT<br/>SIMRAN
            </div>
          </FloatingElement>
        </div>

        {/* Narrative Content */}
        <div className="lg:col-span-7 space-y-8">
          <FloatingElement direction="up" delay={0.3}>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Hi, I&apos;m <span className="text-[#d92027]">Simran</span>.
            </h2>
          </FloatingElement>

          <div className="space-y-6 text-lg md:text-xl text-gray-300 leading-relaxed font-light">
            {portfolioContent.about.description.map((paragraph, idx) => (
              <FloatingElement key={idx} direction="up" delay={0.4 + (idx * 0.1)}>
                <p>{paragraph}</p>
              </FloatingElement>
            ))}
          </div>

          <FloatingElement direction="up" delay={0.8}>
            <div className="mt-12 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-3 gap-8">
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Location</p>
                <p className="font-medium text-white">{portfolioContent.about.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-wider mb-2">Background</p>
                <p className="font-medium text-white">{portfolioContent.about.background}</p>
              </div>
            </div>
          </FloatingElement>

        </div>
      </div>
    </Section>
  );
}
