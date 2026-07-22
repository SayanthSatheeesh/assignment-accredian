"use client";

import { useState } from "react";
import { domainData } from "@/data/siteData";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

export default function DomainExpertise() {
  const [activeTab, setActiveTab] = useState(0);
  const active = domainData.domains[activeTab];

  return (
    <section className="relative py-16 sm:py-20 bg-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-6 py-2.5 bg-blue-100/80 backdrop-blur-md text-blue-700 text-base md:text-lg font-semibold rounded-full mb-4 shadow-sm border border-blue-200/50">
            {domainData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {domainData.subheading}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[320px_1fr] gap-8">
          {/* Tab list */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 scrollbar-hide">
            {domainData.domains.map((domain, i) => (
              <button
                key={domain.id}
                onClick={() => setActiveTab(i)}
                className={`shrink-0 text-left px-5 py-4 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeTab === i
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/20"
                    : "bg-white text-slate-600 border border-slate-100 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50/50"
                }`}
              >
                {domain.title}
              </button>
            ))}
          </div>

          {/* Active domain content */}
          <motion.div 
            key={activeTab} // re-animate on tab change
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white/70 backdrop-blur-md rounded-2xl border border-slate-200/50 p-8 lg:p-10 shadow-lg"
          >
            <div className="mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                {active.title}
              </h3>
              <p className="text-slate-600 text-lg">{active.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
                Key Programs
              </h4>
              {active.programs.map((program, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-3 px-5 py-4 bg-slate-50 hover:bg-blue-50 rounded-xl transition-all duration-300 cursor-default"
                >
                  <ChevronRight
                    size={18}
                    className="text-blue-500 shrink-0 group-hover:translate-x-1 transition-transform"
                  />
                  <span className="text-slate-700 font-medium group-hover:text-blue-700 transition-colors">
                    {program}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
