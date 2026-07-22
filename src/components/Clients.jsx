"use client";

import { clientsData } from "@/data/siteData";
import { motion } from "framer-motion";


function ClientLogo({ logo }) {
  const normalizedName = logo.toLowerCase().replace(/\s+/g, '');

  return (
    <div className="shrink-0 flex items-center justify-center gap-4 w-64 h-28 bg-white/80 backdrop-blur-md rounded-2xl border border-slate-200/50 shadow-sm hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl hover:border-blue-300 transition-all duration-300 group px-6">
      <img 
        src={`/logos/${normalizedName}.png`} 
        alt={`${logo} icon`} 
        className="w-10 h-10 md:w-12 md:h-12 object-contain drop-shadow-sm group-hover:scale-110 transition-transform duration-300"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
        }}
      />
      <span className="text-slate-800 group-hover:text-blue-600 font-bold text-xl md:text-2xl tracking-tight transition-colors duration-300">
        {logo}
      </span>
    </div>
  );
}

export default function Clients() {
  return (
    <section id="clients" className="relative py-16 sm:py-20 bg-slate-100 overflow-hidden">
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
            {clientsData.heading}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900">
            {clientsData.subheading}
          </h2>
        </motion.div>
      </div>

      {/* Scrolling Logo Strip - Full Width */}
      <div className="relative mt-8 max-w-[100vw] overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-100 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-100 to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden group/marquee">
          <div className="flex animate-scroll-x gap-10 py-6 w-max group-hover/marquee:[animation-play-state:paused]">
            {[...clientsData.logos, ...clientsData.logos, ...clientsData.logos].map((logo, i) => (
              <ClientLogo key={i} logo={logo} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
