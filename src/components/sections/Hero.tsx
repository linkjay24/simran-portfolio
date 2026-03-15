"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <Section 
      id="home" 
      className="min-h-screen flex items-center justify-center pt-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center w-full">
        {/* Text Content */}
        <div className="flex flex-col space-y-8 z-10">
          <FloatingElement delay={0.2} direction="up">
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-[#1c1c1c] leading-[0.9]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              SIMRAN <br /> SHARMA
            </h1>
          </FloatingElement>

          <FloatingElement delay={0.4} direction="up">
            <div className="space-y-2">
              <h2 className="text-2xl md:text-3xl font-medium text-[#d92027]">
                {portfolioContent.hero.title}
              </h2>
              <div className="flex flex-wrap gap-2 text-sm md:text-base font-medium text-gray-500 uppercase tracking-widest">
                {portfolioContent.hero.subtitles.map((subtitle, idx) => (
                  <span key={idx} className="flex items-center">
                    {subtitle}
                    {idx < portfolioContent.hero.subtitles.length - 1 && (
                      <span className="mx-2 text-gray-300">|</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </FloatingElement>

          <FloatingElement delay={0.6} direction="up">
            <p className="max-w-md text-lg md:text-xl text-gray-600 leading-relaxed">
              {portfolioContent.hero.introduction}
            </p>
          </FloatingElement>

          <FloatingElement delay={0.8} direction="up">
            <div className="flex flex-wrap gap-4 pt-4">
              <Button href="#portfolio" variant="primary" size="lg">
                {portfolioContent.hero.primaryCta}
              </Button>
              <Button href="#documents" variant="outline" size="lg">
                {portfolioContent.hero.secondaryCta}
              </Button>
            </div>
          </FloatingElement>
        </div>

        {/* Floating Abstract/Portrait Area */}
        <div className="relative h-[500px] lg:h-[700px] w-full flex items-center justify-center">
          {/* Decorative Floating Elements */}
          <FloatingElement 
            delay={0.5} 
            direction="none" 
            float 
            className="absolute top-[10%] left-[10%] w-32 h-32 md:w-64 md:h-64 rounded-full bg-gradient-to-tr from-gray-100 to-gray-200 opacity-60 mix-blend-multiply blur-3xl -z-10"
          >
            <div />
          </FloatingElement>
          
          <FloatingElement 
            delay={0.7} 
            direction="none" 
            float 
            className="absolute bottom-[20%] right-[10%] w-40 h-40 md:w-80 md:h-80 rounded-full bg-gradient-to-bl from-red-50 to-red-100 opacity-60 mix-blend-multiply blur-3xl -z-10"
          >
            <div />
          </FloatingElement>

          {/* Portrait Container - A smooth, slightly asymmetrical floating frame */}
          <FloatingElement 
            delay={0.6} 
            direction="up" 
            distance={100} 
            duration={1.2}
            className="relative w-full max-w-sm md:max-w-md aspect-[3/4] group"
          >
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotateZ: [0, 1, 0, -1, 0]
              }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
              }}
              className="absolute inset-0 bg-gray-200 rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            >
              {/* Fallback pattern until real photo is added */}
              <div className="absolute inset-0 bg-pattern opacity-10" />
              <div className="h-full w-full flex items-center justify-center text-gray-400 font-medium">
                [ Portrait / Editorial Photo ]
              </div>
            </motion.div>
            
            {/* Suspended tag */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, delay: 1, ease: "easeInOut", repeat: Infinity }}
              className="absolute -bottom-6 -right-6 md:-right-12 bg-white px-6 py-4 rounded-full shadow-xl"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#1c1c1c]">
                Based in {portfolioContent.about.location.split(',')[0]}
              </p>
            </motion.div>
          </FloatingElement>
        </div>
      </div>
    </Section>
  );
}
