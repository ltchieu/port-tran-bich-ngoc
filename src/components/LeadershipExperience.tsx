"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { LEADERSHIP_EXPERIENCE_DATA } from "@/constant/portfolio";

export default function LeadershipExperience() {
  const [activeTab, setActiveTab] = useState<"all" | "ambassador" | "representative" | "leadership">("all");

  const containerVariants: Variants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const tabsVariants: Variants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const cardGridVariants: Variants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    initial: { opacity: 0, y: 20, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.9, y: 10, transition: { duration: 0.3 } },
  };

  const tabs = [
    { id: "all", label: "Tất cả" },
    { id: "ambassador", label: "Ambassador" },
    { id: "representative", label: "Representative" },
    { id: "leadership", label: "Leadership" },
  ] as const;

  // Filter activities
  const filteredData = LEADERSHIP_EXPERIENCE_DATA.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  // Vector graphics for categories, animated on card hover
  const renderCategoryGraphic = (category: string, colorClass: string) => {
    const defaultColor = "#8B1C1C";

    if (category === "ambassador") {
      return (
        <svg viewBox="0 0 200 150" className="w-full h-full">
          <defs>
            <linearGradient id={`grad-amb-${colorClass}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={defaultColor} stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFEEAA" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          {/* Background grid pattern */}
          <rect width="200" height="150" fill="#FFFDF9" rx="8" />
          <path d="M 0,25 L 200,25 M 0,75 L 200,75 M 0,125 L 200,125 M 50,0 L 50,150 M 100,0 L 100,150 M 150,0 L 150,150" stroke="#E8E8E8" strokeWidth="0.5" />
          {/* Glowing central orbit */}
          <circle cx="100" cy="75" r="40" fill="none" stroke={`url(#grad-amb-${colorClass})`} strokeWidth="1.5" strokeDasharray="5,5" className="animate-[spin_20s_linear_infinite]" />
          {/* Connection web */}
          <line x1="100" y1="75" x2="60" y2="45" stroke={defaultColor} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="100" y1="75" x2="140" y2="45" stroke={defaultColor} strokeWidth="1" strokeOpacity="0.4" />
          <line x1="100" y1="75" x2="100" y2="120" stroke={defaultColor} strokeWidth="1" strokeOpacity="0.4" />
          {/* Connection nodes */}
          <motion.circle cx="60" cy="45" r="8" fill={defaultColor} whileHover={{ scale: 1.3 }} />
          <motion.circle cx="140" cy="45" r="8" fill="#FFEEAA" stroke={defaultColor} strokeWidth="1" whileHover={{ scale: 1.3 }} />
          <motion.circle cx="100" cy="120" r="6" fill={defaultColor} whileHover={{ scale: 1.3 }} />
          {/* Central globe symbol */}
          <circle cx="100" cy="75" r="22" fill={defaultColor} fillOpacity="0.1" stroke={defaultColor} strokeWidth="2" />
          <path d="M 80,75 Q 100,85 120,75 Q 100,65 80,75 Z" fill="none" stroke={defaultColor} strokeWidth="1.5" />
          <line x1="100" y1="53" x2="100" y2="97" stroke={defaultColor} strokeWidth="1.5" />
          {/* Decorative Sparkles */}
          <path d="M165,95 L170,105 L180,107 L171,114 L174,124 L165,118 L156,124 L159,114 L150,107 L160,105 Z" fill="#FFEEAA" className="animate-pulse" />
        </svg>
      );
    }

    if (category === "representative") {
      return (
        <svg viewBox="0 0 200 150" className="w-full h-full">
          <defs>
            <linearGradient id={`grad-rep-${colorClass}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={defaultColor} />
              <stop offset="100%" stopColor="#FFEEAA" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="#FFFDF9" rx="8" />
          {/* Diagonal design lines */}
          <path d="M-20,130 L180,-20 M20,170 L220,20" stroke="#E8E8E8" strokeWidth="1" />
          {/* Floating ID Card mockup */}
          <motion.g
            initial={{ y: 5 }}
            animate={{ y: [5, -5, 5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <rect x="50" y="25" width="100" height="100" rx="6" fill="#FFFFFF" stroke="#E8E8E8" strokeWidth="1.5" className="shadow-sm" />
            {/* Top red header stripe */}
            <path d="M50.75,25.75 h98.5 v15 h-98.5 Z" fill={defaultColor} />
            {/* Avatar Placeholder */}
            <circle cx="100" cy="65" r="16" fill={`url(#grad-rep-${colorClass})`} />
            <path d="M 90,81 C 90,75 110,75 110,81 Z" fill="#FFFFFF" />
            {/* Name/Sublines */}
            <rect x="75" y="92" width="50" height="4" rx="2" fill={defaultColor} fillOpacity="0.4" />
            <rect x="85" y="102" width="30" height="3" rx="1.5" fill="#E8E8E8" />
            {/* Mini logo badge */}
            <polygon points="100,30 103,36 109,37 104,41 106,47 100,43 94,47 96,41 91,37 97,36" fill="#FFEEAA" />
          </motion.g>
          {/* 4-point Sparkles */}
          <path d="M30,30 C30,37 33,40 40,40 C33,40 30,43 30,50 C30,43 27,40 20,40 C27,40 30,37 30,30 Z" fill={defaultColor} className="animate-pulse" />
        </svg>
      );
    }

    // Leadership graphic
    return (
      <svg viewBox="0 0 200 150" className="w-full h-full">
        <defs>
          <linearGradient id={`grad-lead-${colorClass}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={defaultColor} />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
        <rect width="200" height="150" fill="#FFFDF9" rx="8" />
        {/* Background circular radar */}
        <circle cx="100" cy="75" r="60" fill="none" stroke="#E8E8E8" strokeWidth="0.5" />
        <circle cx="100" cy="75" r="40" fill="none" stroke="#E8E8E8" strokeWidth="0.5" />
        {/* Organization nodes */}
        <line x1="100" y1="75" x2="60" y2="75" stroke={defaultColor} strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="100" y1="75" x2="140" y2="75" stroke={defaultColor} strokeWidth="1.5" strokeDasharray="3,3" />
        <line x1="100" y1="75" x2="100" y2="35" stroke={defaultColor} strokeWidth="1.5" strokeDasharray="3,3" />
        {/* Central Megaphone / Spark node */}
        <circle cx="100" cy="75" r="16" fill={defaultColor} className="shadow-md" />
        <path d="M 94,75 L 102,70 L 102,80 Z M 102,73 L 106,73 L 106,77 L 102,77 Z" fill="#FFFFFF" />
        {/* Outer team boxes */}
        <motion.rect x="45" y="65" width="30" height="20" rx="3" fill="#FFFFFF" stroke={defaultColor} strokeWidth="1.5" whileHover={{ scale: 1.1 }} />
        <motion.rect x="125" y="65" width="30" height="20" rx="3" fill="#FFFFFF" stroke={defaultColor} strokeWidth="1.5" whileHover={{ scale: 1.1 }} />
        <motion.rect x="85" y="25" width="30" height="20" rx="3" fill="#FFFFFF" stroke={defaultColor} strokeWidth="1.5" whileHover={{ scale: 1.1 }} />
        {/* Leadership node tags */}
        <circle cx="60" cy="75" r="3" fill={defaultColor} />
        <circle cx="140" cy="75" r="3" fill={defaultColor} />
        <circle cx="100" cy="35" r="3" fill={defaultColor} />
        {/* Flow indicator wave */}
        <motion.path
          d="M 100,55 A 20,20 0 0,1 120,75"
          fill="none"
          stroke="#FFEEAA"
          strokeWidth="2.5"
          strokeLinecap="round"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
          style={{ transformOrigin: "100px 75px" }}
        />
      </svg>
    );
  };

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="w-full"
    >
      {/* Category Pills Tabs */}
      <motion.div variants={tabsVariants} className="flex flex-wrap items-center gap-3 mb-10 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-2 text-[13px] font-bold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${isActive
                  ? "bg-[#8B1C1C] text-white"
                  : "bg-white border border-[#E8E8E8] text-[#696969] hover:text-[#8B1C1C] hover:bg-[#FFF6F2]"
                }`}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="activeTabOutline"
                  className="absolute inset-0 rounded-full border-2 border-[#8B1C1C]/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>

      {/* Grid wrapper with Framer Motion AnimatePresence for filter shifts */}
      <motion.div
        layout
        variants={cardGridVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredData.map((activity) => (
            <motion.div
              layout
              key={activity.id}
              variants={cardVariants}
              exit="exit"
              className="bg-white border border-[#E8E8E8] rounded-xl flex flex-col justify-between overflow-hidden shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:border-[#8B1C1C]/30 transition-all duration-300 group"
            >
              <div>
                {/* 1. Category Tag Indicator (Pill-badge) */}
                <div className="p-5 pb-0 flex justify-between items-center">
                  <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded bg-[#FFF6F2] text-[#8B1C1C] border border-[#8B1C1C]/20">
                    {activity.category}
                  </span>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 text-gray-400 group-hover:bg-[#8B1C1C] group-hover:text-white transition-all duration-300">
                    <i className={activity.icon} />
                  </div>
                </div>

                {/* 2. Main details: Tên + Vai trò */}
                <div className="px-6 pt-4 flex flex-col gap-1.5">
                  <h4 className="text-[17px] font-black text-[#191919] tracking-tight leading-snug group-hover:text-[#8B1C1C] transition-colors duration-300 font-sans">
                    {activity.name}
                  </h4>
                  <p className="text-[13px] font-semibold italic text-[#8B1C1C]/80 font-sans">
                    {activity.role}
                  </p>
                </div>

                {/* 3. Outcome / Kết quả box */}
                <div className="px-6 pt-4 pb-2">
                  <div className="bg-[#FFF6F2] border-l-2 border-[#8B1C1C] rounded-r p-4 text-[13.5px] leading-relaxed text-[#696969] font-medium font-sans relative">
                    <span className="absolute top-2 right-2 text-[#8B1C1C]/20 text-xs">
                      <i className="fa-solid fa-quote-right" />
                    </span>
                    <span className="font-bold text-[#191919] block mb-1 text-xs uppercase tracking-wider text-[#8B1C1C]/90">
                      <i className="fa-solid fa-location-dot mr-1" /> Kết quả:
                    </span>
                    {activity.outcome}
                  </div>
                </div>
              </div>

              {/* 4. Custom illustration: Hình ảnh (bottom card container) */}
              <div className="p-6 pt-2 select-none overflow-hidden h-40">
                <div className="w-full h-full border border-gray-100/50 rounded-lg overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
                  {renderCategoryGraphic(activity.category, activity.color)}
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
