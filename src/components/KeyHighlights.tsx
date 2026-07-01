"use client";

import React from "react";
import { motion } from "framer-motion";
import { KEY_HIGHLIGHTS_DATA } from "@/constant/portfolio";

export default function KeyHighlights() {
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardVariants = {
    initial: { opacity: 0, y: 30, scale: 0.95 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 15
      }
    }
  };

  return (
    <>
      {/* KEY HIGHLIGHTS section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col mb-12"
      >
        <h3 className="text-3xl font-black text-[#191919] uppercase tracking-tight font-sans">
          KEY HIGHLIGHTS
        </h3>
        <div className="w-16 h-1 bg-[#0057FF] mt-3 rounded-full" />
        <p className="text-[15px] font-medium text-[#696969] mt-4 max-w-2xl leading-relaxed">
          Những con số ấn tượng phản chiếu hành trình hoạt động năng nổ, tinh thần dấn thân và nỗ lực cống hiến không ngừng nghỉ trong suốt chặng đường học tập và phát triển bản thân.
        </p>
      </motion.div>

      {/* Highlights Grid */}
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        {KEY_HIGHLIGHTS_DATA.map((item, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="bg-[#F9F9F9] border border-[#E8E8E8] rounded-lg p-6 sm:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:border-[#0057FF] transition-all duration-300 group"
          >
            {/* Icon Container */}
            <div className="w-12 h-12 rounded-full bg-[#E0EAFF] flex items-center justify-center text-[#0057FF] text-xl transition-colors duration-300 group-hover:bg-[#0057FF] group-hover:text-white">
              <i className={`${item.icon} transition-transform duration-300 group-hover:scale-110`} />
            </div>

            {/* Statistic Number */}
            <div className="text-4xl sm:text-5xl font-black text-[#0057FF] tracking-tight mt-6 group-hover:scale-102 transition-transform duration-300 font-sans">
              {item.number}
            </div>

            {/* Title / Label */}
            <h4 className="text-[16px] font-bold text-[#191919] mt-3 font-sans">
              {item.label}
            </h4>

            {/* Sub-description details */}
            <p className="text-[14px] font-medium text-[#696969] mt-2 leading-relaxed font-sans">
              {item.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}
