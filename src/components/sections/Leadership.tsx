"use client";

import { motion } from "framer-motion";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { Heart, Star, Users, Briefcase } from "lucide-react";

export function Leadership() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Leadership": return <Star className="w-5 h-5 text-amber-500" />;
      case "Social Impact": return <Heart className="w-5 h-5 text-rose-500" />;
      case "Events": return <Briefcase className="w-5 h-5 text-emerald-500" />;
      case "Campus Roles": return <Users className="w-5 h-5 text-blue-500" />;
      default: return <Star className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <Section id="leadership" className="bg-[#1c1c1c] text-white">
      <div className="text-center mb-16 md:mb-24">
        <FloatingElement direction="up" delay={0.2}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 uppercase tracking-tight">
            Impact & Leadership
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Meaningful work across community development, social initiatives, and campus leadership.
          </p>
        </FloatingElement>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {portfolioContent.leadership.map((item, index) => (
          <FloatingElement 
            key={index}
            direction="up" 
            delay={0.05 * index}
          >
            <motion.div 
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/5 border border-white/10 p-6 rounded-3xl hover:bg-white/10 transition-colors duration-300 flex items-start gap-4"
            >
              <div className="p-3 bg-white/10 rounded-2xl shrink-0">
                {getCategoryIcon(item.category)}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 font-medium">
                  {item.organization}
                </p>
              </div>
            </motion.div>
          </FloatingElement>
        ))}
      </div>
    </Section>
  );
}
