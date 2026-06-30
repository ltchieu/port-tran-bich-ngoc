"use client";

import React from "react";
import { motion } from "framer-motion";
import { JOURNEY_TIMELINE_DATA } from "@/constant/portfolio";

export default function Timeline() {
  return (
    <div className="w-full py-16 sm:py-20 bg-white">
      {/* Timeline Title Headers */}
      <div className="flex flex-col mb-16 select-none">
        <h2 className="text-3xl sm:text-4xl font-black text-[#191919] uppercase tracking-tight font-sans">
          MY JOURNEY
        </h2>
        <h3 className="text-lg font-serif italic text-[#8B1C1C] mt-1">
          Timeline
        </h3>
        <div className="w-12 h-1 bg-[#8B1C1C] mt-3 rounded-full" />
      </div>

      {/* Timeline Content Axis Wrapper */}
      <motion.div
        initial="initial"
        whileInView="animate"
        viewport={{ once: true, amount: 0.05 }}
        className="relative w-full overflow-hidden"
      >
        
        {/* Animated Central Vertical Axis Line */}
        <motion.div
          className="absolute top-0 bottom-0 left-[23px] lg:left-1/2 w-0.5 bg-[#8B1C1C] origin-top"
          variants={{
            initial: { scaleY: 0 },
            animate: { scaleY: 1 }
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Timeline Items */}
        <div className="flex flex-col gap-10 lg:gap-12 relative w-full">
          {JOURNEY_TIMELINE_DATA.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-start relative w-full ${
                  isLeft ? "lg:justify-start" : "lg:justify-end"
                }`}
              >
                {/* 1. Bullet point dot container on center line */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1.3 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: index * 0.1 + 0.2 }}
                  className="absolute left-[23px] lg:left-1/2 w-4 h-4 rounded-full border-4 border-white bg-[#8B1C1C] -translate-x-[7px] lg:-translate-x-2 z-10 flex items-center justify-center shadow-sm"
                />

                {/* 2. Timeline item content card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    x: isLeft ? -50 : 50,
                  }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
                  className={`w-full lg:w-[45%] pl-12 lg:pl-0 ${
                    isLeft ? "lg:pr-8 lg:text-right" : "lg:pl-8 lg:text-left"
                  }`}
                >
                  <div className="bg-[#FFFDF9] border border-[#E8E8E8] hover:border-[#8B1C1C]/40 rounded-lg p-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 group">
                    
                    {/* Year Label */}
                    <div
                      className={`inline-block px-3 py-1 bg-[#FFF6F2] text-[#8B1C1C] font-bold text-sm rounded-full mb-3 ${
                        isLeft ? "lg:ml-auto" : ""
                      }`}
                    >
                      {item.year}
                    </div>

                    {/* Milestone title with FontAwesome Icon */}
                    <div
                      className={`flex items-center gap-2 mb-2 font-sans font-bold text-[16px] text-[#191919] ${
                        isLeft ? "lg:justify-end" : "lg:justify-start"
                      }`}
                    >
                      {isLeft && <i className={`${item.icon} text-[#8B1C1C] text-sm hidden lg:inline`} />}
                      <span>{item.title}</span>
                      {(!isLeft || typeof window !== "undefined" && window.innerWidth < 1024) && (
                        <i className={`${item.icon} text-[#8B1C1C] text-sm lg:inline`} />
                      )}
                    </div>

                    {/* Milestone description */}
                    <p className="text-[14px] font-medium text-[#696969] leading-relaxed">
                      {item.description}
                    </p>

                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </motion.div>
    </div>
  );
}
