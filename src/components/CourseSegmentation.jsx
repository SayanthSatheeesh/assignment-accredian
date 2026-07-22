"use client";

import { courseSegmentationData } from "@/data/siteData";
import { BookOpen, Building2, Lightbulb, Layers } from "lucide-react";
import { motion } from "framer-motion";

const iconMap = { BookOpen, Building2, Lightbulb, Layers };

const colorMap = {
  blue: {
    bg: "from-blue-50 to-blue-100/50",
    border: "border-blue-100 hover:border-blue-300",
    icon: "from-blue-100 to-blue-200 text-blue-600",
    tag: "bg-blue-100 text-blue-700",
  },
  emerald: {
    bg: "from-emerald-50 to-emerald-100/50",
    border: "border-emerald-100 hover:border-emerald-300",
    icon: "from-emerald-100 to-emerald-200 text-emerald-600",
    tag: "bg-emerald-100 text-emerald-700",
  },
  violet: {
    bg: "from-violet-50 to-violet-100/50",
    border: "border-violet-100 hover:border-violet-300",
    icon: "from-violet-100 to-violet-200 text-violet-600",
    tag: "bg-violet-100 text-violet-700",
  },
  amber: {
    bg: "from-amber-50 to-amber-100/50",
    border: "border-amber-100 hover:border-amber-300",
    icon: "from-amber-100 to-amber-200 text-amber-600",
    tag: "bg-amber-100 text-amber-700",
  },
};

export default function CourseSegmentation() {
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
            {courseSegmentationData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 max-w-3xl mx-auto">
            {courseSegmentationData.subheading}
          </h2>
        </motion.div>

        {/* Segment Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courseSegmentationData.segments.map((seg, i) => {
            const Icon = iconMap[seg.icon];
            const colors = colorMap[seg.color];
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                key={i}
                className={`group p-7 rounded-2xl bg-gradient-to-br ${colors.bg} backdrop-blur-sm border ${colors.border} shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02]`}
              >
                <div
                  className={`w-12 h-12 mb-5 rounded-xl bg-gradient-to-br ${colors.icon} flex items-center justify-center`}
                >
                  {Icon && <Icon size={22} />}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {seg.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {seg.tags.map((tag, j) => (
                    <span
                      key={j}
                      className={`px-3 py-1.5 ${colors.tag} text-xs font-medium rounded-full`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
