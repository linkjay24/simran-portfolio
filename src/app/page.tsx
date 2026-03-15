import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { CreativeFlow } from "@/components/sections/CreativeFlow";
import { Portfolio } from "@/components/sections/Portfolio";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Leadership } from "@/components/sections/Leadership";
import { Skills } from "@/components/sections/Skills";
import { Documents } from "@/components/sections/Documents";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Sections built with Framer Motion and modern Tailwind styling */}
      <Hero />
      <About />
      <Expertise />
      <CreativeFlow />
      <Portfolio />
      <Experience />
      <Education />
      <Leadership />
      <Skills />
      <Documents />
      <Contact />
      
      <Footer />
    </main>
  );
}
