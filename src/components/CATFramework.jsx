"use client";

import { catFrameworkData } from "@/data/siteData";
import { motion } from "framer-motion";

const stepColors = [
  { bg: "from-blue-500 to-blue-600", shadow: "shadow-blue-500/30" },
  { bg: "from-indigo-500 to-indigo-600", shadow: "shadow-indigo-500/30" },
  { bg: "from-violet-500 to-violet-600", shadow: "shadow-violet-500/30" },
];

export default function CATFramework() {
  return (
    <section id="cat" className="relative py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-6 py-2.5 bg-blue-100/80 backdrop-blur-md text-blue-700 text-base md:text-lg font-semibold rounded-full mb-4 shadow-sm border border-blue-200/50">
            {catFrameworkData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {catFrameworkData.subheading}
          </h2>
        </motion.div>

        {/* CAT Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {catFrameworkData.steps.map((step, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              key={i} 
              className="relative group"
            >
              {/* Connector line */}
              {i < catFrameworkData.steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-indigo-200 -translate-x-1/2 z-0" />
              )}
              <div className="relative text-center p-8 rounded-2xl bg-gradient-to-br from-white to-slate-50 border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-xl transition-all duration-500">
                {/* Letter badge */}
                <div
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${stepColors[i].bg} ${stepColors[i].shadow} shadow-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-white text-3xl font-extrabold">
                    {step.letter}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
