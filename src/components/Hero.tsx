"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-[70px] min-h-[600px] lg:h-[750px] flex flex-col justify-between bg-gradient-to-br from-[#8B1C1C] to-[#A61F1F] text-white overflow-hidden"
    >
      {/* Background decorative radial overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent pointer-events-none" />

      {/* 1. Frame-free Portrait Overlay (Z-10) - sits behind the PORTFOLIO overlay */}
      <div className="absolute bottom-0 right-0 w-full lg:w-[48%] h-[75%] sm:h-[80%] lg:h-[95%] z-10 select-none pointer-events-none">
        <Image
          src="/bich_ngoc_portrait_v2.png"
          alt="Trần Bích Ngọc Portrait"
          fill
          priority
          className="object-contain object-bottom"
          sizes="(max-w-768px) 100vw, 48vw"
        />
      </div>

      {/* 2. Absolute Stretched Serif Title (Z-20) - overlaps on top of the picture with custom fonts per character */}
      <div className="absolute bottom-[-1.5vw] left-20 w-full z-20 select-none pointer-events-none overflow-hidden whitespace-nowrap px-6 lg:px-10">
        <h1 className="flex items-center justify-start gap-[0.8vw] font-normal text-[10.5vw] sm:text-[11vw] lg:text-[10vw] leading-none gold-text-gradient opacity-95 drop-shadow-xl select-none">
          <span className="font-serif gold-text-gradient">P</span>
          <span className="font-vibes normal-case italic text-[12.5vw] sm:text-[13vw] lg:text-[12vw] relative top-[-0.04em] px-[2.5vw] -mx-[2.6vw] gold-text-gradient">O</span>
          <span className="font-serif gold-text-gradient">R</span>
          <span className="font-serif gold-text-gradient">T</span>
          <span className="font-vibes normal-case italic text-[12.5vw] sm:text-[13vw] lg:text-[12vw] relative top-[-0.04em] px-[2vw] -mx-[2.1vw] gold-text-gradient">F</span>
          <span className="font-serif gold-text-gradient">O</span>
          <span className="font-serif gold-text-gradient">L</span>
          <span className="font-serif gold-text-gradient">I</span>
          <span className="font-serif gold-text-gradient">O</span>
        </h1>
      </div>

      {/* 3. Full-screen content container (Z-30) */}
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col justify-between flex-1 py-12 relative z-30 pointer-events-none">

        {/* Top Metadata Headers (spans full screen / full width of container) */}
        <div className="flex items-start justify-between w-full text-[10px] tracking-[0.25em] font-sans font-bold text-white/90 mb-12 sm:mb-20 pointer-events-auto">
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
        </div>

        {/* Cursive Welcome Text (slanted, stacked in two lines) */}
        <div className="relative select-none pl-2 mt-auto mb-10 lg:mb-58 pointer-events-auto">
          <h2 className="font-cursive text-5xl sm:text-7xl lg:text-[85px] text-gold-accent tracking-wide leading-none transform -rotate-3 origin-left drop-shadow-md">
            Welcome
          </h2>
          <h2 className="font-cursive text-4xl sm:text-6xl lg:text-[70px] text-gold-accent tracking-wide leading-none pl-20 sm:pl-28 mt-2 transform -rotate-1 drop-shadow-md">
            to my
          </h2>
        </div>

      </div>
    </section>
  );
}
