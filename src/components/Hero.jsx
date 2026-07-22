"use client";

import { useState, useEffect } from "react";
import { heroData } from "@/data/siteData";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const rotatingWords = ["Enterprise", "Workforce", "Teams", "Organization"];

export default function Hero({ onEnquireClick }) {
  const [currentWord, setCurrentWord] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
        setIsAnimating(false);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-white to-blue-50/50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-200/10 to-indigo-200/10 rounded-full blur-3xl" />

      {/* Floating grid dots */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'radial-gradient(circle, #1a73e8 1.5px, transparent 1.5px)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-6 py-2.5 mb-8 bg-white/70 backdrop-blur-md border border-slate-200 shadow-sm rounded-full text-blue-700 text-base md:text-lg font-semibold"
        >
          <Sparkles size={18} className="text-blue-500" />
          Enterprise Learning Solutions
        </motion.div>

        {/* Main heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6"
        >
          {heroData.headline}{" "}
          <span className="relative inline-block">
            <span
              className={`bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent transition-all duration-300 ${
                isAnimating
                  ? "opacity-0 translate-y-4"
                  : "opacity-100 translate-y-0"
              }`}
            >
              {rotatingWords[currentWord]}
            </span>
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-600 leading-relaxed mb-10"
        >
          {heroData.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onEnquireClick}
            className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-full shadow-xl hover:shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
          >
            {heroData.ctaText}
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
          <a
            href="#accredianEdge"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#accredianEdge")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 border-2 border-slate-200 text-slate-700 font-semibold rounded-full hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-300"
          >
            Learn More
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 flex flex-wrap items-center justify-center gap-x-8 gap-y-6 text-slate-700 text-lg sm:text-xl md:text-2xl font-bold"
        >
          <span className="flex items-center gap-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-emerald-400 shadow-sm" />
            Trusted by 200+ Companies
          </span>
          <span className="w-px h-8 bg-slate-300 hidden xl:block" />
          <span className="flex items-center gap-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-400 shadow-sm" />
            10,000+ Professionals Trained
          </span>
          <span className="w-px h-8 bg-slate-300 hidden xl:block" />
          <span className="flex items-center gap-3">
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-violet-400 shadow-sm" />
            Industry-Recognized Certifications
          </span>
        </motion.div>
      </div>
    </section>
  );
}
