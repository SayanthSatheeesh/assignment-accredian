"use client";

import { ctaBannerData } from "@/data/siteData";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTABanner({ onEnquireClick }) {
  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 border border-white/20 rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/5 rounded-full" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
          {ctaBannerData.heading}
        </h2>
        <p className="text-xl text-blue-100 mb-10">
          {ctaBannerData.subheading}
        </p>
        <button
          onClick={onEnquireClick}
          className="group inline-flex items-center gap-2 px-10 py-4 bg-white text-blue-700 font-bold rounded-full shadow-xl hover:shadow-2xl hover:bg-blue-50 transition-all duration-300 transform hover:-translate-y-1"
        >
          {ctaBannerData.ctaText}
          <ArrowRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
      </motion.div>
    </section>
  );
}
