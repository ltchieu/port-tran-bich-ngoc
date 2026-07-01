"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  const letterVariants = {
    initial: { opacity: 0, y: 40 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 70,
        damping: 12,
        mass: 0.8
      }
    }
  };

  return (
    <section
      id="home"
      className="relative pt-[70px] h-screen min-h-[650px] flex flex-col justify-between bg-gradient-to-br from-[#8B1C1C] to-[#A61F1F] text-white overflow-hidden"
    >
      {/* Background decorative radial overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />

      {/* 1. Frame-free Portrait Overlay (Z-10) - sits behind the PORTFOLIO overlay */}
      <motion.div
        initial={{ opacity: 0, x: 60, y: 30 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        className="absolute bottom-0 right-0 w-full lg:w-[48%] h-[75%] sm:h-[80%] lg:h-[95%] z-10 select-none pointer-events-none"
      >
        <Image
          src="/bich_ngoc_portrait_v2.png"
          alt="Trần Bích Ngọc Portrait"
          fill
          priority
          className="object-contain object-bottom"
          sizes="(max-w-768px) 100vw, 48vw"
        />
      </motion.div>

      {/* 2. Absolute Stretched Serif Title (Z-20) - overlaps on top of the picture with custom fonts per character */}
      <div className="absolute bottom-[2vw] left-6 lg:left-60 right-6 lg:right-20 z-20 select-none pointer-events-none px-6 lg:px-10 overflow-visible">
        <motion.div
          initial="initial"
          animate="animate"
          variants={{
            initial: {},
            animate: {
              transition: {
                staggerChildren: 0.05,
                delayChildren: 0.5
              }
            }
          }}
          className="relative h-[12vw] sm:h-[13vw] lg:h-[12vw] w-full"
        >
          {/* P */}
          <motion.span variants={letterVariants} className="absolute left-0 bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>P</motion.span>

          {/* O */}
          <motion.span variants={letterVariants} className="absolute left-[7vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>O</motion.span>

          {/* R */}
          <motion.span variants={letterVariants} className="absolute left-[15vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>R</motion.span>

          {/* T */}
          <motion.span variants={letterVariants} className="absolute left-[23vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>T</motion.span>

          {/* F */}
          <motion.span variants={letterVariants} className="absolute left-[31vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>F</motion.span>

          {/* O */}
          <motion.span variants={letterVariants} className="absolute left-[39vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>O</motion.span>

          {/* L */}
          <motion.span variants={letterVariants} className="absolute left-[48vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>L</motion.span>

          {/* I */}
          <motion.span variants={letterVariants} className="absolute left-[54.5vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>I</motion.span>

          {/* O */}
          <motion.span variants={letterVariants} className="absolute left-[58.5vw] bottom-[1vw] z-10 text-[11vw] sm:text-[11.5vw] lg:text-[11vw] leading-none gold-text-gradient" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>O</motion.span>
        </motion.div>
      </div>

      {/* 3. Full-screen content container (Z-30) */}
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col justify-between flex-1 py-12 relative z-30 pointer-events-none">

        {/* Top Metadata Headers (spans full screen / full width of container) */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex items-start justify-between w-full text-[10px] tracking-[0.25em] font-sans font-bold text-white/90 mb-12 sm:mb-20 pointer-events-auto"
        >
          {/* Top Left: Stacked Roles */}
          <div className="flex flex-col leading-relaxed gap-0.5">
            <span>COMMUNICATION /</span>
            <span>PUBLIC RELATIONS /</span>
            <span>EVENT / CONTENT CREATOR</span>
          </div>

          {/* Top Middle: Year */}
          <div className="hidden sm:block">
            <span>2026</span>
          </div>

          {/* Top Right: Stacked Brand Name */}
          <div className="flex flex-col text-right leading-none font-black text-[12px] tracking-[0.15em] border-r-2 pr-2 border-gold-accent/40">
            <span>BÍCH</span>
            <span>NGỌC</span>
          </div>
        </motion.div>

        {/* Cursive Welcome Text (slanted, stacked in two lines) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.35 }}
          className="relative select-none pl-2 mt-auto mb-10 lg:mb-58 pointer-events-auto"
        >
          <h2 className="font-cursive text-5xl sm:text-7xl lg:text-[85px] text-gold-accent tracking-wide leading-none transform -rotate-3 scale-x-125 lg:scale-x-[1.3] origin-left drop-shadow-md">
            Welcome
          </h2>
          <h2 className="font-cursive text-4xl sm:text-6xl lg:text-[70px] text-gold-accent tracking-wide leading-none pl-20 sm:pl-28 mt-8 transform -rotate-1 drop-shadow-md">
            to my
          </h2>
        </motion.div>

      </div>
    </section>
  );
}
