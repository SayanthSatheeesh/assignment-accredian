"use client";

import { whoShouldJoinData } from "@/data/siteData";
import { Monitor, Briefcase, Rocket, Crown } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = { Monitor, Briefcase, Rocket, Crown };

export default function WhoShouldJoin() {
  return (
    <section className="relative py-16 sm:py-20 bg-slate-50 overflow-hidden">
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
            {whoShouldJoinData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {whoShouldJoinData.subheading}
          </h2>
        </motion.div>

        {/* Profile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {whoShouldJoinData.profiles.map((profile, i) => {
            const Icon = iconMap[profile.icon];
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i}
                className="group relative p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-1 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 flex items-center justify-center group-hover:from-blue-100 group-hover:to-indigo-100 transition-all duration-300">
                  {Icon && (
                    <Icon
                      size={28}
                      className="text-blue-600 group-hover:text-blue-700 transition-colors"
                    />
                  )}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {profile.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {profile.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
