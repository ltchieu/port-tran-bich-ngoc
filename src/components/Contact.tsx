"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CONTACT_INFO = [
  {
    label: "Email",
    value: "tranbichngoc.umt@gmail.com",
    href: "mailto:tranbichngoc.umt@gmail.com",
    icon: "fa-solid fa-envelope",
    accent: "#0057FF",
  },
  {
    label: "Facebook",
    value: "Trần Bích Ngọc",
    href: "https://www.facebook.com/be.seen.1800/",
    icon: "fa-brands fa-facebook",
    accent: "#1877F2",
  },
  {
    label: "LinkedIn",
    value: "Trần Bích Ngọc",
    href: "https://www.linkedin.com/in/tranbichngoc",
    icon: "fa-brands fa-linkedin",
    accent: "#0A66C2",
  },
  {
    label: "Điện thoại",
    value: "0xxx xxx xxx",
    href: "tel:+84",
    icon: "fa-solid fa-phone",
    accent: "#059669",
  },
];

export default function Contact() {
  const quoteRef = useRef<HTMLDivElement>(null);
  const isQuoteInView = useInView(quoteRef, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="relative w-full bg-[#191919] overflow-hidden"
    >
      {/* ─── Background decorative elements ─── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Large faded star top-right */}
        <svg
          viewBox="0 0 100 100"
          className="absolute -top-20 -right-20 w-[400px] h-[400px] text-[#8B1C1C] fill-current opacity-[0.04]"
        >
          <path d="M50 0 L63 38 L100 38 L70 60 L83 100 L50 75 L17 100 L30 60 L0 38 L37 38 Z" />
        </svg>
        {/* Small 4-point sparkle bottom-left */}
        <svg
          viewBox="0 0 100 100"
          className="absolute bottom-16 left-[8%] w-6 h-6 text-[#FFEEAA] fill-current opacity-20 animate-pulse"
          style={{ animationDuration: "3s" }}
        >
          <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
        </svg>
        {/* Small 4-point sparkle mid-right */}
        <svg
          viewBox="0 0 100 100"
          className="absolute top-1/3 right-[12%] w-8 h-8 text-[#8B1C1C] fill-current opacity-15 animate-pulse"
          style={{ animationDuration: "4s" }}
        >
          <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
        </svg>
        {/* Gradient glow spot */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B1C1C] rounded-full opacity-[0.03] blur-[120px]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 relative z-10">

        {/* ─── HERO QUOTE SECTION ─── */}
        <div ref={quoteRef} className="pt-24 sm:pt-32 pb-20 sm:pb-24 flex flex-col items-center text-center">
          {/* Decorative quote mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isQuoteInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="mb-8"
          >
            <i className="fa-solid fa-quote-left text-4xl sm:text-5xl text-[#8B1C1C] opacity-40" />
          </motion.div>

          {/* The Quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            animate={isQuoteInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="max-w-3xl"
          >
            <p className="text-2xl sm:text-3xl lg:text-4xl font-serif italic text-white/90 leading-relaxed tracking-tight">
              &ldquo;I believe every experience is an opportunity to{" "}
              <span className="text-[#FFEEAA] font-bold not-italic">learn</span>,
              every challenge is a chance to{" "}
              <span className="text-[#FFEEAA] font-bold not-italic">grow</span>,
              and every story deserves to be{" "}
              <span className="text-[#FFEEAA] font-bold not-italic">shared</span>.&rdquo;
            </p>
          </motion.blockquote>

          {/* Author attribution */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isQuoteInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex items-center gap-3"
          >
            <div className="w-8 h-px bg-[#8B1C1C]" />
            <span className="text-[13px] font-bold uppercase tracking-widest text-white/50">
              Trần Bích Ngọc
            </span>
            <div className="w-8 h-px bg-[#8B1C1C]" />
          </motion.div>
        </div>

        {/* ─── DIVIDER ─── */}
        <div className="w-full h-px bg-white/[0.06]" />

        {/* ─── CONTACT INFO SECTION ─── */}
        <div className="py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-start">

            {/* Left column: CTA heading */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight font-sans leading-tight">
                  LET&apos;S{" "}
                  <span className="text-[#8B1C1C]">CONNECT</span>
                </h2>
                <div className="w-12 h-1 bg-[#8B1C1C] mt-4 rounded-full" />
                <p className="text-[14px] font-medium text-white/50 mt-6 leading-relaxed max-w-md">
                  Mình luôn sẵn sàng lắng nghe, hợp tác và kết nối. Nếu bạn có dự án thú vị hoặc cơ hội hợp tác, đừng ngần ngại liên hệ nhé!
                </p>
              </motion.div>
            </div>

            {/* Right column: Contact cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONTACT_INFO.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative bg-white/[0.04] border border-white/[0.06] backdrop-blur-sm rounded-xl p-5 flex items-center gap-4 hover:bg-white/[0.08] hover:border-white/[0.12] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                >
                  {/* Hover accent line */}
                  <div
                    className="absolute top-0 left-0 w-0 group-hover:w-full h-[2px] transition-all duration-500 rounded-b-full"
                    style={{ backgroundColor: item.accent }}
                  />

                  {/* Icon */}
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300"
                    style={{ backgroundColor: item.accent }}
                  >
                    <i className={`${item.icon} text-base`} />
                  </div>

                  {/* Text */}
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-white/35">
                      {item.label}
                    </span>
                    <span className="text-[14px] font-semibold text-white/80 group-hover:text-white truncate transition-colors duration-300">
                      {item.value}
                    </span>
                  </div>

                  {/* Arrow indicator */}
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px] text-white/20 group-hover:text-white/50 ml-auto flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                </motion.a>
              ))}
            </div>

          </div>
        </div>

        {/* ─── FOOTER ─── */}
        <div className="w-full h-px bg-white/[0.06]" />
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] font-medium text-white/30 tracking-wide">
            © 2026 Trần Bích Ngọc. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {CONTACT_INFO.filter((c) => c.href.startsWith("http")).map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/25 hover:text-white/60 transition-colors duration-200"
              >
                <i className={`${item.icon} text-base`} />
              </a>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
