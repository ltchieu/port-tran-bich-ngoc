"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { EXTRA_PORTFOLIO_DATA, NITORI_RESPONSIBILITIES } from "@/constant/portfolio";
import LeadershipExperience from "./LeadershipExperience";
import MediaExperience from "./MediaExperience";
import EventsCommunity from "./EventsCommunity";

type ExperienceSection = "work" | "school";

export default function Experience() {
  const [activeSection, setActiveSection] = useState<ExperienceSection>("work");

  const headerVariants: Variants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const headerItemVariants: Variants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const lineVariants: Variants = {
    initial: { opacity: 0, scaleX: 0 },
    animate: { opacity: 1, scaleX: 1, transition: { duration: 0.5, ease: "easeOut" } },
  };

  const tabsVariants: Variants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const containerVariants: Variants = {
    initial: { opacity: 0, y: 25 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
    exit: { opacity: 0, y: -25, transition: { duration: 0.3 } },
  };

  const childItemVariants: Variants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-24 bg-white border-t border-b border-[#E8E8E8]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">

        {/* Main Section Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col mb-12 select-none"
        >
          <motion.h2
            variants={headerItemVariants}
            className="text-3xl sm:text-4xl font-black text-[#8B1C1C] uppercase tracking-tight font-sans"
          >
            EXPERIENCE
          </motion.h2>
          <motion.div
            variants={lineVariants}
            style={{ originX: 0 }}
            className="w-16 h-1 bg-[#191919] mt-3 rounded-full"
          />
        </motion.div>

        {/* Top Section Switcher Tabs */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={tabsVariants}
          className="flex border-b border-[#E8E8E8] mb-12 gap-8 select-none"
        >
          <button
            onClick={() => setActiveSection("work")}
            className={`pb-4 text-base sm:text-lg font-black uppercase tracking-wider transition-all duration-300 relative cursor-pointer ${activeSection === "work" ? "text-[#8B1C1C]" : "text-[#696969] hover:text-[#8B1C1C]"
              }`}
          >
            Kinh nghiệm làm việc (Work Experience)
            {activeSection === "work" && (
              <motion.div
                layoutId="activeSectionLine"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B1C1C]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
          <button
            onClick={() => setActiveSection("school")}
            className={`pb-4 text-base sm:text-lg font-black uppercase tracking-wider transition-all duration-300 relative cursor-pointer ${activeSection === "school" ? "text-[#8B1C1C]" : "text-[#696969] hover:text-[#8B1C1C]"
              }`}
          >
            Kinh nghiệm khi đi học (School Experience)
            {activeSection === "school" && (
              <motion.div
                layoutId="activeSectionLine"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B1C1C]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        </motion.div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          {activeSection === "work" ? (
            <motion.div
              key="work-experience"
              initial="initial"
              whileInView="animate"
              exit="exit"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="w-full bg-white border border-[#E8E8E8] rounded-xl p-6 sm:p-8 md:p-10 shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#8B1C1C]/40 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Left Column: Role profile info */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  {/* Period Badge */}
                  <motion.div variants={childItemVariants} className="flex items-center gap-3">
                    <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] px-3.5 py-1.5 rounded border border-[#8B1C1C]/30 font-sans">
                      2025 - 2026
                    </span>
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#FFF6F2] border border-[#8B1C1C]/25 text-[#8B1C1C]">
                      <i className="fa-solid fa-briefcase text-sm" />
                    </div>
                  </motion.div>

                  {/* Company & Position */}
                  <motion.div variants={childItemVariants} className="flex flex-col gap-1">
                    <h4 className="text-2xl font-black text-[#191919] font-sans tracking-tight">
                      Nitori Retail Vietnam
                    </h4>
                    <p className="text-[15px] font-extrabold text-[#8B1C1C] font-sans">
                      Retail Staff & SNS Content Creator
                    </p>
                  </motion.div>

                  {/* Quote block */}
                  <motion.div
                    variants={childItemVariants}
                    className="bg-[#FFF6F2] border-l-4 border-[#8B1C1C] rounded-r-md p-5 text-[14px] leading-relaxed text-[#191919] font-sans font-medium italic relative"
                  >
                    <span className="absolute top-2 right-3 text-[#8B1C1C]/20 text-xl font-serif">
                      <i className="fa-solid fa-quote-right" />
                    </span>
                    &quot;Tư vấn khách hàng, quản lý trưng bày và phối hợp sản xuất nội dung số trên các nền tảng mạng xã hội của Nitori.&quot;
                  </motion.div>

                  {/* Competencies */}
                  <motion.div variants={childItemVariants} className="flex flex-col gap-3">
                    <h5 className="text-[12px] font-black uppercase tracking-wider text-[#191919]">
                      Kỹ năng cốt lõi (Key Competencies):
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Retail Operations",
                        "Social Media Content Creation",
                        "Brand Communication",
                        "Customer Service",
                        "Team Collaboration"
                      ].map((comp, cIdx) => (
                        <span
                          key={cIdx}
                          className="text-[11px] font-semibold text-[#8B1C1C] bg-[#FFF6F2] border border-[#8B1C1C]/30 hover:bg-[#8B1C1C] hover:text-white hover:border-[#8B1C1C] rounded px-3 py-1.5 transition-all duration-300 font-sans cursor-default"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column: Detailed responsibilities with highlighted terms */}
                <div className="lg:col-span-7 flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-[#E8E8E8] pt-8 lg:pt-0 lg:pl-8">
                  <motion.h5 variants={childItemVariants} className="text-[13px] font-black uppercase tracking-wider text-[#191919]">
                    Công việc chi tiết (Key Responsibilities):
                  </motion.h5>
                  <ul className="flex flex-col gap-5">
                    {NITORI_RESPONSIBILITIES.map((item, index) => {
                      const parts = item.desc.split(item.highlight);
                      return (
                        <motion.li
                          key={index}
                          variants={childItemVariants}
                          className="text-[14px] font-medium text-[#696969] leading-relaxed flex items-start"
                        >
                          <i className="fa-solid fa-circle-check text-[#8B1C1C] text-sm mr-3 mt-1 shrink-0" />
                          <span>
                            <strong className="text-[#191919]">{item.title}</strong>:{" "}
                            {parts[0]}
                            <strong>{item.highlight}</strong>
                            {parts[1]}
                          </span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="school-activities"
              initial="initial"
              whileInView="animate"
              exit="exit"
              viewport={{ once: true, margin: "-100px" }}
              variants={containerVariants}
              className="flex flex-col gap-16"
            >
              {/* Part 1: LEADERSHIP • AMBASSADOR • REPRESENTATION */}
              <motion.div variants={childItemVariants} className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] border border-[#8B1C1C]/25 px-3 py-1 rounded">
                    Part 01
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#191919] uppercase tracking-tight font-sans">
                    LEADERSHIP • AMBASSADOR • REPRESENTATION
                  </h3>
                </div>
                <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
                  Hành trình đại diện hình ảnh sinh viên UMT, quảng bá văn hóa đọc và dẫn dắt hoạt động truyền thông tại các câu lạc bộ & tổ chức xã hội uy tín.
                </p>

                <LeadershipExperience />
              </motion.div>

              {/* Part 1 & 2 Horizontal Separator */}
              <motion.div variants={childItemVariants} className="w-full h-px bg-[#E8E8E8]" />

              {/* Part 2: COMMUNICATION • MEDIA */}
              <motion.div variants={childItemVariants} className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] border border-[#8B1C1C]/25 px-3 py-1 rounded">
                    Part 02
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#191919] uppercase tracking-tight font-sans">
                    COMMUNICATION • MEDIA
                  </h3>
                </div>
                <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
                  Hoạt động sáng tạo nội dung đa nền tảng, thiết kế kế hoạch truyền thông tích hợp và sản xuất sản phẩm video clip sự kiện thực tế.
                </p>

                <MediaExperience />
              </motion.div>

              {/* Part 2 & 3 Horizontal Separator */}
              <motion.div variants={childItemVariants} className="w-full h-px bg-[#E8E8E8]" />

              {/* Part 3: EVENTS • COMMUNITY */}
              <motion.div variants={childItemVariants} className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] border border-[#8B1C1C]/25 px-3 py-1 rounded">
                    Part 03
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#191919] uppercase tracking-tight font-sans">
                    EVENTS • COMMUNITY
                  </h3>
                </div>
                <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
                  Tổ chức sự kiện, dẫn chương trình và tình nguyện cộng đồng — những hoạt động rèn luyện kỹ năng lãnh đạo, tinh thần phục vụ và khả năng kết nối con người.
                </p>

                <EventsCommunity />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

