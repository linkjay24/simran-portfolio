"use client";

import { useState } from "react";
import { portfolioContent } from "@/data/content";
import { Section } from "../ui/Section";
import { FloatingElement } from "../ui/FloatingElement";
import { Button } from "../ui/Button";
import { FileText, ExternalLink, Download, FileUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Documents() {
  const [activeTab, setActiveTab] = useState<"resume" | "portfolio" | "links">("resume");

  return (
    <Section id="documents" className="bg-[#f8f8f7]">
      <div className="max-w-6xl mx-auto w-full">
        <FloatingElement direction="up" delay={0.2} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#1c1c1c] mb-4 uppercase tracking-tight">
            Documents & Links
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            View or download my comprehensive resume, expanded portfolio PDF, and external project links.
          </p>
        </FloatingElement>

        {/* Custom Tabs */}
        <FloatingElement direction="up" delay={0.3} className="mb-8">
          <div className="flex flex-wrap justify-center gap-2 bg-white p-2 rounded-full border border-gray-200 w-fit mx-auto shadow-sm">
            <button
              onClick={() => setActiveTab("resume")}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "resume" ? "bg-[#1c1c1c] text-white shadow-md" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Resume PDF
            </button>
            <button
              onClick={() => setActiveTab("portfolio")}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "portfolio" ? "bg-[#1c1c1c] text-white shadow-md" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Portfolio PDF
            </button>
            <button
              onClick={() => setActiveTab("links")}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === "links" ? "bg-[#1c1c1c] text-white shadow-md" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              Project Links
            </button>
          </div>
        </FloatingElement>

        {/* Tab Content Container */}
        <div className="relative rounded-[2rem] overflow-hidden bg-white border border-gray-100 shadow-xl min-h-[600px] w-full">
          <AnimatePresence mode="wait">
            {activeTab === "resume" && (
              <motion.div
                key="resume"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col"
              >
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-100 text-[#d92027] rounded-lg">
                      <FileText size={20} />
                    </div>
                    <span className="font-bold text-[#1c1c1c]">Simran_Sharma_Resume.pdf</span>
                  </div>
                  <Button 
                    href={portfolioContent.documents.resumePdf} 
                    variant="outline" 
                    size="sm"
                    className="gap-2"
                    download
                  >
                    <Download size={16} /> Download
                  </Button>
                </div>
                <div className="flex-1 bg-gray-200 w-full h-full">
                  <iframe 
                    src={`${portfolioContent.documents.resumePdf}#toolbar=0`} 
                    className="w-full h-full"
                    title="Resume PDF Viewer"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "portfolio" && (
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex flex-col"
              >
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-100 text-[#d92027] rounded-lg">
                      <FileUp size={20} />
                    </div>
                    <span className="font-bold text-[#1c1c1c]">Simran_Sharma_Portfolio.pdf</span>
                  </div>
                  <Button 
                    href={portfolioContent.documents.portfolioPdf} 
                    variant="outline" 
                    size="sm"
                    className="gap-2"
                    download
                  >
                    <Download size={16} /> Download
                  </Button>
                </div>
                <div className="flex-1 bg-gray-200 w-full h-full">
                  <iframe 
                    src={`${portfolioContent.documents.portfolioPdf}#toolbar=0`} 
                    className="w-full h-full"
                    title="Portfolio PDF Viewer"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === "links" && (
              <motion.div
                key="links"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 overflow-y-auto p-8 md:p-12"
              >
                <h3 className="text-2xl font-bold mb-8 text-[#1c1c1c]">External Resources & Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Generate placeholder links for portfolio items that are likely external media */}
                  {portfolioContent.portfolio
                    .filter(item => ["News & Media", "Video/Film", "PR"].includes(item.category))
                    .map((item, index) => (
                      <a 
                        key={index}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col p-6 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-xs font-bold uppercase tracking-widest text-[#d92027]">
                            {item.category}
                          </span>
                          <ExternalLink size={18} className="text-gray-400 group-hover:text-[#1c1c1c] transition-colors" />
                        </div>
                        <h4 className="text-lg font-bold text-[#1c1c1c] mb-2">{item.title}</h4>
                        <p className="text-sm text-gray-500 mb-4 flex-grow">{item.description}</p>
                        <span className="text-sm font-medium text-gray-400 group-hover:text-[#d92027] transition-colors">
                          Add project link here →
                        </span>
                      </a>
                    ))}
                    
                    {/* Generic Reusable Extra Link Block */}
                    <a 
                      href="#placeholder"
                      className="group flex flex-col p-6 rounded-2xl border border-dashed border-gray-300 bg-transparent hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 items-center justify-center text-center min-h-[200px]"
                    >
                      <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4 text-gray-400 group-hover:text-[#1c1c1c] transition-colors">
                        <ExternalLink size={24} />
                      </div>
                      <h4 className="text-lg font-bold text-gray-400 group-hover:text-[#1c1c1c] transition-colors mb-2">
                        Add New External Link
                      </h4>
                      <p className="text-sm text-gray-400 max-w-xs">
                        Supports YouTube, Google Drive, Behance, Canva, and direct URLs.
                      </p>
                    </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
