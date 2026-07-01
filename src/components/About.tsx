"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Timeline from "./Timeline";
import KeyHighlights from "./KeyHighlights";
import { SKILLS_DATA } from "@/constant/portfolio";

export default function About() {
  const [coords, setCoords] = useState({ w: 0, h: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Measure container size dynamically to draw precise vector outline border
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setCoords({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight,
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  return (
    <section
      id="about"
      className="relative w-full py-16 sm:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

          {/* LEFT COLUMN: ABOUT ME info + details */}
          <div className="lg:col-span-7 flex flex-col gap-10">

            {/* Header + Bio Paragraph layout (like image) */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                initial: {},
                animate: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start relative"
            >
              {/* Title column: Stacked ABOUT ME */}
              <motion.div
                variants={{
                  initial: { opacity: 0, x: -30 },
                  animate: { opacity: 1, x: 0, transition: { duration: 0.6 } }
                }}
                className="md:col-span-3 lg:col-span-4 flex flex-col"
              >
                <h2 className="text-4xl md:text-5xl font-black text-[#8B1C1C] leading-none tracking-tight">
                  ABOUT
                  <br />
                  ME
                </h2>
              </motion.div>

              {/* Bio paragraph column: Chamfered text box */}
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
                }}
                ref={containerRef}
                className="md:col-span-9 lg:col-span-8 relative p-6 sm:p-8 bg-[#FFFDF9] rounded-b-md rounded-l-md"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 0 100%)",
                }}
              >
                {/* SVG Outline Overlay for Biography box */}
                {coords.w > 0 && coords.h > 0 && (
                  <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 10 }}
                  >
                    <path
                      d={`
                        M 40 0 
                        L ${coords.w - 24} 0 
                        L ${coords.w} 24 
                        L ${coords.w} ${coords.h} 
                        L 0 ${coords.h} 
                        L 0 0 
                      `}
                      fill="none"
                      stroke="#8B1C1C"
                      strokeWidth="1.5"
                    />
                    {/* Decorative horizontal line extending under the title "ABOUT ME" (only on md+ screen widths) */}
                    <line
                      x1="0"
                      y1="0"
                      x2="-100"
                      y2="0"
                      stroke="#8B1C1C"
                      strokeWidth="1.5"
                      className="hidden md:block"
                    />
                  </svg>
                )}

                <div className="relative z-20 text-[14px] leading-relaxed text-[#191919] font-sans font-medium flex flex-col gap-4">
                  <p>
                    Xin chào, mình là <span className="font-bold text-[#8B1C1C]">Trần Bích Ngọc</span>, sinh viên ngành <span className="font-bold text-[#8B1C1C]">Truyền thông Đa phương tiện</span> tại Trường Đại học Quản lý và Công nghệ TP.HCM (UMT).
                  </p>
                  <p>
                    Trong suốt hành trình đại học, mình lựa chọn bước ra khỏi vùng an toàn để trải nghiệm nhiều vai trò khác nhau: từ <span className="font-bold text-[#8B1C1C]">Content Creator, Event Organizer, MC, Student Leader, Researcher</span> đến <span className="font-bold text-[#8B1C1C]">Student Ambassador</span>. Mỗi dự án đều giúp mình phát triển tư duy truyền thông, khả năng lãnh đạo và tinh thần chủ động học hỏi.
                  </p>
                  <p>
                    Đến nay, mình đã tham gia hơn 60 hoạt động học thuật, truyền thông và cộng đồng; đạt nhiều giải thưởng, học bổng và cơ hội đại diện cho các tổ chức trong nước cũng như quốc tế.
                  </p>
                  <p>
                    Mình tin rằng truyền thông không chỉ là tạo ra nội dung đẹp, mà còn là khả năng kết nối con người, lan tỏa giá trị và tạo ra những thay đổi tích cực cho cộng đồng.
                  </p>
                  <p>
                    Mục tiêu của mình là trở thành một <span className="font-bold text-[#8B1C1C]">Communication & PR Professional</span>, đồng thời tiếp tục theo đuổi con đường giảng dạy và sáng tạo nội dung trong tương lai.
                  </p>
                </div>
              </motion.div>
            </motion.div>

            {/* Languages, Education, and Awards section */}
            <div className="flex flex-col gap-8 pl-0 md:pl-[33%] lg:pl-[33%]">

              {/* Languages */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-[#8B1C1C] flex items-center gap-2">
                  Ngoại ngữ:
                </h3>
                <ul className="text-[15px] font-medium text-[#191919] flex flex-col gap-1.5 font-sans">
                  <li>
                    Vietnamese – <span className="text-[#8B1C1C] font-semibold">Native</span>
                  </li>
                  <li>
                    English – <span className="text-[#8B1C1C] font-semibold">Intermediate B2 (VSTEP)</span>
                  </li>
                </ul>
              </div>

              {/* Education */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-[#8B1C1C] flex items-center gap-2">
                  Trình độ học vấn:
                </h3>
                <div className="flex flex-col gap-2">
                  <h4 className="text-[16px] font-bold text-[#8B1C1C] font-serif">
                    Trường Đại học Quản lý và Công nghệ TP.HCM (UMT)
                  </h4>
                  <ul className="text-[15px] font-medium text-[#191919] flex flex-col gap-1.5 font-sans list-disc list-inside pl-1">
                    <li>
                      Niên khóa: <span className="font-bold">2022 – 2026</span>
                    </li>
                    <li>
                      Ngành: <span className="font-bold">Truyền thông Đa phương tiện</span>
                    </li>
                    <li>
                      Chuyên ngành: <span className="font-bold">Quản trị Truyền thông | GPA 3.5/4.0</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Certificates & Awards */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-[#8B1C1C] flex items-center gap-2">
                  Chứng chỉ, giải thưởng:
                </h3>
                <ul className="text-[15px] font-medium text-[#191919] flex flex-col gap-2 font-sans list-disc list-inside pl-1">
                  <li>
                    Học bổng kỹ năng <span className="font-bold">OKR Business (90%)</span> & Học bổng <span className="font-bold">Sharing The Dream (SCG)</span>
                  </li>
                  <li>
                    Chung kết giải thưởng truyền thông quốc tế <span className="font-bold">PRCA APAC Awards 2026</span>
                  </li>
                  <li>
                    Giải Nhì cuộc thi &quot;Ý tưởng Nghiên cứu Khoa học Sinh viên 2025–2026&quot;
                  </li>
                  <li>
                    Đại sứ Toàn năng <span className="font-bold">Ecommerce Passport 2026</span> & Đại sứ Sinh viên <span className="font-bold">Teach For Vietnam 2026</span>
                  </li>
                </ul>
              </div>

            </div>

            {/* Bottom skills & tools layout */}
            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                initial: {},
                animate: {
                  transition: {
                    staggerChildren: 0.1
                  }
                }
              }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mt-4"
            >
              {/* Professional Skills column */}
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="md:col-span-7 flex flex-col gap-4"
              >
                <h3 className="text-xl font-bold text-[#8B1C1C]">
                  Kỹ năng chuyên môn
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {SKILLS_DATA.map((skill, idx) => (
                    <motion.span
                      key={idx}
                      variants={{
                        initial: { opacity: 0, scale: 0.8 },
                        animate: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100, delay: idx * 0.03 } }
                      }}
                      className="px-4 py-2 bg-[#FFF6F2] border border-[#8B1C1C]/40 text-[#8B1C1C] font-semibold text-[13px] rounded-md transition-all hover:bg-[#8B1C1C] hover:text-white hover:border-[#8B1C1C] cursor-default duration-300"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Tools column */}
              <motion.div
                variants={{
                  initial: { opacity: 0, y: 30 },
                  animate: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="md:col-span-5 flex flex-col gap-4"
              >
                <h3 className="text-xl font-bold text-[#8B1C1C]">
                  Công cụ:
                </h3>
                <div className="grid grid-cols-3 gap-3">

                  {/* Canva */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <span className="font-cursive text-[#00C4CC] text-2xl font-normal group-hover:scale-110 transition-transform duration-300 select-none">
                      Canva
                    </span>
                  </motion.div>

                  {/* CapCut */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="w-8 h-8 text-black fill-current group-hover:scale-110 transition-transform duration-300"
                    >
                      <path d="M25 22h14l26 28-26 28H25l26-28z" />
                      <path d="M75 22H61L35 50l26 28h14L49 50z" />
                    </svg>
                  </motion.div>

                  {/* Photoshop */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <div className="w-8 h-8 bg-[#001E36] border border-[#00C8FF] rounded flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-[#00C8FF] font-sans font-bold text-sm tracking-tighter select-none">
                        Ps
                      </span>
                    </div>
                  </motion.div>

                  {/* Meta */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <i className="fa-brands fa-meta text-[#0064E0] text-2xl group-hover:scale-110 transition-transform duration-300" />
                  </motion.div>

                  {/* ChatGPT */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <i className="fa-brands fa-openai text-[#10a37f] text-2xl group-hover:scale-110 transition-transform duration-300" />
                  </motion.div>

                  {/* Premiere */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="h-14 bg-white border border-gray-100 rounded-xl flex items-center justify-center shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-default"
                  >
                    <div className="w-8 h-8 bg-[#1E002C] border border-[#EA77FF] rounded flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <span className="text-[#EA77FF] font-sans font-bold text-sm tracking-tighter select-none">
                        Pr
                      </span>
                    </div>
                  </motion.div>

                </div>
              </motion.div>

            </motion.div>

          </div>

          {/* RIGHT COLUMN: Red star shape backdrop + Overlapping Portrait image */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              initial: {},
              animate: {
                transition: {
                  staggerChildren: 0.15
                }
              }
            }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[400px] sm:min-h-[500px] lg:h-[600px] mt-6 lg:mt-0 select-none"
          >

            {/* 1. Large tilted background star */}
            <motion.div
              variants={{
                initial: { opacity: 0, scale: 0.7, rotate: -25 },
                animate: { opacity: 0.95, scale: 1.1, rotate: -12, transition: { type: "spring", stiffness: 80 } }
              }}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-[85%] h-[85%] text-[#8B1C1C] fill-current opacity-95 transition-all duration-500 hover:rotate-[-6deg]"
              >
                <path d="M50 0 L63 38 L100 38 L70 60 L83 100 L50 75 L17 100 L30 60 L0 38 L37 38 Z" />
              </svg>
            </motion.div>

            {/* 2. Floating sparkles (4-point stars) */}
            {/* Sparkle Left */}
            <svg
              viewBox="0 0 100 100"
              className="w-8 h-8 text-[#8B1C1C] fill-current absolute left-[5%] top-[45%] animate-pulse"
              style={{ animationDuration: "3s" }}
            >
              <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
            </svg>

            {/* Sparkle Right */}
            <svg
              viewBox="0 0 100 100"
              className="w-10 h-10 text-[#8B1C1C] fill-current absolute right-[10%] top-[10%] animate-pulse"
              style={{ animationDuration: "2.5s" }}
            >
              <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
            </svg>

            {/* 3. Portrait image in the foreground */}
            <motion.div
              variants={{
                initial: { opacity: 0, y: 50 },
                animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
              }}
              className="relative w-[75%] sm:w-[65%] lg:w-[95%] h-[85%] sm:h-[90%] lg:h-[100%] z-20 flex items-end"
            >
              <Image
                src="/bich_ngoc_portrait_v2.png"
                alt="Trần Bích Ngọc Portrait"
                width={500}
                height={600}
                priority
                className="object-contain object-bottom pointer-events-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] hover:scale-102 transition-transform duration-500"
              />
            </motion.div>

          </motion.div>

        </div>

        {/* Separator / Divider for Timeline */}
        <div className="w-full h-px bg-[#E8E8E8] my-16 sm:my-20" />

        {/* Standalone Key Highlights Component */}
        <KeyHighlights />

        {/* Separator / Divider for Highlights */}
        <div className="w-full h-px bg-[#E8E8E8] my-16 sm:my-20" />

        {/* Timeline Component */}
        <Timeline />

      </div>
    </section>
  );
}
