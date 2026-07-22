"use client";

import { howItWorksData } from "@/data/siteData";
import { Search, Map, Zap } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = { Search, Map, Zap };

export default function HowItWorks() {
  return (
    <section id="howItWorks" className="relative py-16 sm:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
        backgroundSize: '30px 30px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 bg-blue-500/10 backdrop-blur-md text-blue-400 text-base md:text-lg font-semibold rounded-full mb-4 border border-blue-500/20 shadow-sm">
            {howItWorksData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            {howItWorksData.subheading}
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorksData.steps.map((step, i) => {
            const Icon = iconMap[step.icon];
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                key={i}
                className="group relative p-8 rounded-2xl bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-blue-500/30 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                {/* Step number */}
                <div className="absolute top-4 right-4 text-6xl font-extrabold text-white/[0.05] select-none pointer-events-none">
                  {step.number}
                </div>
                <div className="relative">
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-indigo-500/30 transition-colors duration-300">
                    {Icon && (
                      <Icon
                        size={24}
                        className="text-blue-400 group-hover:text-blue-300 transition-colors"
                      />
                    )}
                  </div>
                  <div className="text-sm font-bold text-blue-400 mb-2">
                    Step {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
