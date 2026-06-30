"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ACHIEVEMENTS_DATA } from "@/constant/portfolio";

export default function Achievements() {
  const years = Object.keys(ACHIEVEMENTS_DATA)
    .map(Number)
    .sort((a, b) => b - a) as (keyof typeof ACHIEVEMENTS_DATA)[];

  // Collect all featured items across all years for the spotlight
  const featuredItems = years.flatMap((year) =>
    ACHIEVEMENTS_DATA[year]
      .filter((item) => item.featured)
      .map((item) => ({ ...item, year }))
  );

  return (
    <section
      id="achievements"
      className="w-full py-20 sm:py-24 bg-[#FFFDF9] border-t border-[#E8E8E8]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Section Header */}
        <div className="flex flex-col mb-16 select-none">
          <h2 className="text-3xl sm:text-4xl font-black text-[#191919] uppercase tracking-tight font-sans">
            ACHIEVEMENTS & AWARDS
          </h2>
          <div className="w-16 h-1 bg-[#8B1C1C] mt-3 rounded-full" />
          <p className="text-[14px] font-medium text-[#696969] mt-4 max-w-2xl leading-relaxed">
            Những giải thưởng, học bổng và danh hiệu tiêu biểu phản ánh nỗ lực không ngừng trong hành trình học tập, nghiên cứu và hoạt động cộng đồng.
          </p>
        </div>

        {/* ─── FEATURED SPOTLIGHT GRID ─── */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <i className="fa-solid fa-trophy text-[#FFEEAA] text-lg" />
            <h3 className="text-lg font-black text-[#191919] uppercase tracking-wide font-sans">
              Nổi bật
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredItems.map((item, idx) => (
              <motion.div
                key={`featured-${idx}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative bg-white border border-[#E8E8E8] rounded-xl p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
              >
                {/* Top accent gradient stripe */}
                <div
                  className="absolute top-0 left-0 w-full h-[3px] rounded-b-full"
                  style={{ background: `linear-gradient(90deg, ${item.accent}, ${item.accent}66)` }}
                />

                {/* Year badge */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full"
                    style={{
                      color: item.accent,
                      backgroundColor: `${item.accent}12`,
                      borderColor: `${item.accent}30`,
                      border: `1px solid ${item.accent}30`,
                    }}
                  >
                    {item.year}
                  </span>
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.2 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white shadow-md"
                    style={{ backgroundColor: item.accent }}
                  >
                    <i className={`${item.icon} text-sm`} />
                  </motion.div>
                </div>

                {/* Title */}
                <h4 className="text-[15px] font-black text-[#191919] leading-snug tracking-tight font-sans group-hover:text-[#8B1C1C] transition-colors duration-300">
                  {item.title}
                </h4>

                {/* Decorative featured star badge */}
                <div className="absolute bottom-3 right-3 opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-500">
                  <i className="fa-solid fa-trophy text-4xl" style={{ color: item.accent }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─── FULL AWARDS BY YEAR (Expandable) ─── */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <i className="fa-solid fa-list-check text-[#8B1C1C] text-base" />
            <h3 className="text-lg font-black text-[#191919] uppercase tracking-wide font-sans">
              Chi tiết theo năm
            </h3>
          </div>

          <div className="flex flex-col gap-6">
            {years.map((year) => (
              <YearAccordion key={year} year={year} items={ACHIEVEMENTS_DATA[year]} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ─── Year Accordion Component ─── */
function YearAccordion({
  year,
  items,
}: {
  year: number;
  items: { title: string; icon: string; featured: boolean; accent: string }[];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const featuredCount = items.filter((i) => i.featured).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden shadow-[0_1px_6px_rgba(0,0,0,0.02)]"
    >
      {/* Accordion Header (always visible) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-6 py-5 cursor-pointer group hover:bg-[#FAFAFA] transition-colors duration-200"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl font-black text-[#8B1C1C] font-sans tabular-nums">
            {year}
          </span>
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-[#696969] bg-[#F4F4F4] px-2 py-0.5 rounded-full">
              {items.length} giải thưởng
            </span>
            {featuredCount > 0 && (
              <span className="text-[11px] font-bold text-[#FFEEAA] bg-[#8B1C1C] px-2 py-0.5 rounded-full flex items-center gap-1">
                <i className="fa-solid fa-star text-[9px]" />
                {featuredCount} nổi bật
              </span>
            )}
          </div>
        </div>
        <motion.i
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="fa-solid fa-chevron-down text-[#696969] group-hover:text-[#8B1C1C] text-sm transition-colors duration-200"
        />
      </button>

      {/* Accordion Body (expandable) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 pt-1 border-t border-[#F0F0F0]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                {items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: idx * 0.04 }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group/item ${
                      item.featured
                        ? "bg-[#FFFDF9] border border-[#FFEEAA]/60 hover:border-[#FFEEAA]"
                        : "bg-[#FAFAFA] border border-transparent hover:border-[#E8E8E8]"
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-md flex items-center justify-center text-white text-xs flex-shrink-0 group-hover/item:scale-110 transition-transform duration-200"
                      style={{ backgroundColor: item.accent }}
                    >
                      <i className={item.icon} />
                    </div>
                    <span className={`text-[13px] font-semibold leading-snug font-sans ${
                      item.featured ? "text-[#191919]" : "text-[#696969]"
                    }`}>
                      {item.title}
                    </span>
                    {item.featured && (
                      <i className="fa-solid fa-star text-[9px] text-[#FFEEAA] ml-auto flex-shrink-0" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
