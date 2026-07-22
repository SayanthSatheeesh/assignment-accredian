"use client";

import { edgeData } from "@/data/siteData";
import {
  Settings,
  TrendingUp,
  Target,
  BarChart3,
  Users,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";

const iconMap = { Settings, TrendingUp, Target, BarChart3, Users, Award };

export default function AccredianEdge() {
  return (
    <section id="accredianEdge" className="relative py-16 sm:py-20 bg-slate-50 overflow-hidden">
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
            {edgeData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {edgeData.subheading}
          </h2>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {edgeData.cards.map((card, i) => {
            const Icon = iconMap[card.icon];
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i}
                className="group relative p-8 rounded-2xl bg-white/70 backdrop-blur-md border border-slate-200/50 shadow-sm hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.02] to-indigo-600/[0.03] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative">
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center group-hover:from-blue-100 group-hover:to-indigo-100 transition-colors duration-300">
                    {Icon && (
                      <Icon
                        size={24}
                        className="text-blue-600 group-hover:text-blue-700 transition-colors"
                      />
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {card.description}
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
