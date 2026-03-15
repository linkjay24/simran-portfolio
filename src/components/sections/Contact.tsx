"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { Send, Instagram, Phone, Mail } from "lucide-react";

export function Contact() {
  return (
    <Section id="contact" className="bg-[#1c1c1c] text-white">
      <div className="max-w-4xl mx-auto w-full">
        <FloatingElement direction="up" delay={0.2} className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 uppercase tracking-tight">
            Let&apos;s Connect
          </h2>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
            Whether for collaborations, freelance opportunities, or creative conversations.
          </p>
        </FloatingElement>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          
          <FloatingElement direction="right" delay={0.3}>
            <a 
              href={`mailto:${portfolioContent.contact.email1}`}
              className="group flex flex-col items-center justify-center p-12 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-[#d92027] transition-all duration-500 h-full text-center relative overflow-hidden"
            >
              {/* Animated background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-[#d92027] transition-colors duration-500 z-10">
                <Mail size={28} />
              </div>
              
              <h3 className="text-2xl font-bold mb-2 z-10">Email Me</h3>
              <p className="text-gray-400 group-hover:text-white/90 text-sm md:text-base font-medium break-all z-10 transition-colors duration-500">
                {portfolioContent.contact.email1}
              </p>
            </a>
          </FloatingElement>
          
          <div className="flex flex-col gap-6 md:gap-8 h-full">
            <FloatingElement direction="left" delay={0.4} className="flex-1">
              <a 
                href={portfolioContent.contact.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all duration-300 h-full"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mr-6 group-hover:bg-white group-hover:text-black transition-colors duration-300 shrink-0">
                  <Instagram size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Instagram</h3>
                  <p className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    @{portfolioContent.contact.instagram}
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                  <Send size={20} className="text-[#d92027]" />
                </div>
              </a>
            </FloatingElement>

            <FloatingElement direction="left" delay={0.5} className="flex-1">
              <a 
                href={`tel:${portfolioContent.contact.phone}`}
                className="group flex items-center p-8 bg-white/5 border border-white/10 rounded-[2rem] hover:bg-white/10 transition-all duration-300 h-full"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mr-6 group-hover:bg-white group-hover:text-black transition-colors duration-300 shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Phone</h3>
                  <p className="text-gray-400 group-hover:text-white transition-colors duration-300">
                    {portfolioContent.contact.phone}
                  </p>
                </div>
              </a>
            </FloatingElement>
          </div>
        </div>

        <FloatingElement direction="up" delay={0.6}>
          <div className="mt-16 md:mt-24 flex items-center justify-center gap-4 text-gray-500 font-medium">
            <div className="w-12 h-px bg-white/20" />
            <span className="uppercase tracking-widest text-sm">Or reach out via resume</span>
            <div className="w-12 h-px bg-white/20" />
          </div>
          <div className="mt-4 text-center">
             <p className="text-sm text-gray-600">
                Alt Email: {portfolioContent.contact.email2}
             </p>
          </div>
        </FloatingElement>

      </div>
    </Section>
  );
}
