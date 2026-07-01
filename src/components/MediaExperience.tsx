"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { MEDIA_EXPERIENCE_DATA } from "@/constant/portfolio";

type CategoryFilter = "all" | "content" | "video" | "photography" | "projects";

export default function MediaExperience() {
  const [activeTab, setActiveTab] = useState<CategoryFilter>("all");
  const [selectedProject, setSelectedProject] = useState<typeof MEDIA_EXPERIENCE_DATA[number] | null>(null);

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
    exit: { opacity: 0, scale: 0.92, y: 10, transition: { duration: 0.3 } },
  };

  const tabs = [
    { id: "all", label: "Tất cả" },
    { id: "content", label: "Content Creation" },
    { id: "video", label: "Video Production" },
    { id: "photography", label: "Photography" },
    { id: "projects", label: "Creative Projects" },
  ] as const;

  // Filter project cards
  const filteredProjects = MEDIA_EXPERIENCE_DATA.filter((project) => {
    if (activeTab === "all") return true;
    return project.category === activeTab;
  });

  // Stagger animation helpers for modal content
  const modalContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const modalItemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 14 },
    },
  };

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="w-full"
    >
      {/* Category Tabs */}
      <motion.div variants={tabsVariants} className="flex flex-wrap items-center gap-3 mb-10 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-5 py-2.5 text-[13px] font-bold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${isActive
                  ? "bg-[#8B1C1C] text-white"
                  : "bg-white border border-[#E8E8E8] text-[#696969] hover:text-[#8B1C1C] hover:bg-[#FFF6F2]"
                }`}
            >
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="activeMediaTabOutline"
                  className="absolute inset-0 rounded-full border-2 border-[#8B1C1C]/25"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </motion.div>

      {/* Grid of Project Cards with Framer Motion layoutId */}
      <motion.div
        layout
        variants={cardGridVariants}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              variants={cardVariants}
              exit="exit"
              onClick={() => setSelectedProject(project)}
              className="bg-white border border-[#E8E8E8] rounded-xl overflow-hidden p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.08)] hover:-translate-y-1.5 hover:border-[#8B1C1C]/30 transition-all duration-300 group cursor-pointer relative"
            >
              {/* Outer card glowing hover ring element (lively effect) */}
              <div className="absolute inset-0 border border-transparent group-hover:border-[#8B1C1C]/15 rounded-xl pointer-events-none transition-all duration-500" />

              {/* Top Category Tag + Icon */}
              <div className="flex justify-between items-center mb-5">
                <span className="px-2.5 py-1 text-[9px] uppercase font-black tracking-wider rounded bg-[#FFF6F2] text-[#8B1C1C] border border-[#8B1C1C]/20">
                  {project.category}
                </span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-gray-50 border border-gray-100 text-gray-400 group-hover:bg-[#8B1C1C] group-hover:text-white group-hover:rotate-12 transition-all duration-300">
                  <i className={project.icon} />
                </div>
              </div>

              {/* Title & Role */}
              <div className="flex flex-col gap-1.5 mb-6">
                <h4 className="text-[17px] font-black text-[#191919] tracking-tight leading-snug group-hover:text-[#8B1C1C] transition-colors duration-300 font-sans">
                  {project.project}
                </h4>
                <p className="text-[13px] font-bold text-[#8B1C1C]/80 font-sans">
                  {project.role}
                </p>
              </div>

              {/* Short Teaser Summary */}
              <p className="text-[13.5px] font-medium text-[#696969] leading-relaxed mb-6 font-sans line-clamp-3">
                {project.objective}
              </p>

              {/* Click to expand hover indicator */}
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#8B1C1C] group-hover:underline uppercase tracking-wider transition-colors duration-300 mt-auto">
                <span>Chi tiết case study</span>
                <i className="fa-solid fa-arrow-right group-hover:translate-x-1.5 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Modal Popup with Staggered Animations */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

            {/* Backdrop filter blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#191919]/60 backdrop-blur-md cursor-zoom-out"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="bg-white border border-[#E8E8E8] w-full max-w-3xl max-h-[85vh] rounded-2xl shadow-[0_24px_50px_rgba(0,0,0,0.18)] z-10 overflow-hidden flex flex-col relative"
            >
              {/* Close Button overlay */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-[#8B1C1C] hover:bg-[#FFF6F2] active:scale-95 transition-all duration-200 z-30 cursor-pointer"
                aria-label="Close case study"
              >
                <i className="fa-solid fa-xmark text-sm" />
              </button>

              {/* Modal Header details */}
              <div className="p-6 sm:p-8 bg-[#FFF6F2] border-b border-[#E8E8E8] relative flex flex-col gap-2">
                <span className="self-start px-2.5 py-1 text-[9px] uppercase font-black tracking-wider rounded bg-[#FFF6F2] text-[#8B1C1C] border border-[#8B1C1C]/20">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-[#191919] tracking-tight leading-snug font-sans max-w-[90%]">
                  {selectedProject.project}
                </h3>
                <div className="flex items-center gap-2 text-[14px] font-bold text-[#8B1C1C]">
                  <i className={`${selectedProject.icon} text-sm`} />
                  <span>Vai trò: {selectedProject.role}</span>
                </div>
                {/* Horizontal progress line flourish (lively effect) */}
                <div className="absolute bottom-0 left-0 w-full h-[2.5px] bg-[#8B1C1C]" />
              </div>

              {/* Modal scrollable details content with Staggered entries */}
              <motion.div
                variants={modalContainerVariants}
                initial="hidden"
                animate="visible"
                className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6"
              >
                {/* 1. Objective / Mục tiêu */}
                <motion.div variants={modalItemVariants} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-black text-[#191919] uppercase tracking-wider font-sans">
                    <i className="fa-solid fa-bullseye text-[#8B1C1C]" />
                    <span>Mục tiêu (Objective)</span>
                  </div>
                  <p className="text-[14px] font-medium text-[#696969] leading-relaxed pl-7">
                    {selectedProject.objective}
                  </p>
                </motion.div>

                {/* 2. My Contribution / Đóng góp */}
                <motion.div variants={modalItemVariants} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-black text-[#191919] uppercase tracking-wider font-sans">
                    <i className="fa-solid fa-pen-clip text-[#8B1C1C]" />
                    <span>Công việc / Đóng góp (My Contribution)</span>
                  </div>
                  <p className="text-[14px] font-medium text-[#696969] leading-relaxed pl-7">
                    {selectedProject.contribution}
                  </p>
                </motion.div>

                {/* 3. Outcome / Kết quả */}
                <motion.div variants={modalItemVariants} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm font-black text-[#191919] uppercase tracking-wider font-sans">
                    <i className="fa-solid fa-square-poll-vertical text-[#8B1C1C]" />
                    <span>Kết quả (Outcome)</span>
                  </div>
                  <div className="ml-7 p-4 bg-[#FFF6F2] border-l-4 border-[#8B1C1C] rounded-r text-[14px] font-semibold text-[#191919] leading-relaxed">
                    {selectedProject.outcome}
                  </div>
                </motion.div>

                {/* 4. Reflection / Chiêm nghiệm */}
                <motion.div variants={modalItemVariants} className="flex flex-col gap-2 mb-2">
                  <div className="flex items-center gap-2 text-sm font-black text-[#191919] uppercase tracking-wider font-sans">
                    <i className="fa-solid fa-lightbulb text-[#FFEEAA] bg-[#191919] px-1 py-0.5 rounded-sm" />
                    <span>Chiêm nghiệm / Bài học (Reflection)</span>
                  </div>
                  <p className="text-[14px] font-medium text-[#696969] leading-relaxed pl-7 italic">
                    &quot;{selectedProject.reflection}&quot;
                  </p>
                </motion.div>
              </motion.div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-gray-50 border-t border-[#E8E8E8] flex justify-end items-center">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-5 h-9 bg-[#191919] hover:bg-[#8B1C1C] text-white text-[12px] font-bold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer"
                >
                  Đóng Case Study
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
