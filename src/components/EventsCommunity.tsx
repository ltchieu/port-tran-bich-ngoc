"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EVENTS_COMMUNITY_DATA } from "@/constant/portfolio";

type EventCategory = "all" | "organizer" | "mc" | "volunteer";

const CATEGORY_META: Record<Exclude<EventCategory, "all">, { label: string; icon: string; gradient: string }> = {
  organizer: { label: "Event Organizer", icon: "fa-solid fa-calendar-check", gradient: "from-rose-600 to-orange-500" },
  mc: { label: "MC", icon: "fa-solid fa-microphone-lines", gradient: "from-violet-600 to-indigo-500" },
  volunteer: { label: "Volunteer", icon: "fa-solid fa-hand-holding-heart", gradient: "from-emerald-600 to-teal-500" },
};

export default function EventsCommunity() {
  const [activeTab, setActiveTab] = useState<EventCategory>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const tabs: { id: EventCategory; label: string; icon: string }[] = [
    { id: "all", label: "Tất cả", icon: "fa-solid fa-layer-group" },
    { id: "organizer", label: "Event Organizer", icon: "fa-solid fa-calendar-check" },
    { id: "mc", label: "MC", icon: "fa-solid fa-microphone-lines" },
    { id: "volunteer", label: "Volunteer", icon: "fa-solid fa-hand-holding-heart" },
  ];

  const filteredData = EVENTS_COMMUNITY_DATA.filter((item) => {
    if (activeTab === "all") return true;
    return item.category === activeTab;
  });

  // Group items by category for the "all" view category headers
  const categories = ["organizer", "mc", "volunteer"] as const;

  return (
    <div className="w-full">
      {/* Category tabs with icon pill buttons */}
      <div className="flex flex-wrap items-center gap-3 mb-12 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 text-[13px] font-bold uppercase tracking-wider rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-[#8B1C1C] text-white shadow-lg shadow-[#8B1C1C]/20"
                  : "bg-[#FFFDF9] border border-[#E8E8E8] text-[#696969] hover:text-[#191919] hover:bg-[#F9F9F9] hover:shadow-sm"
              }`}
            >
              <i className={`${tab.icon} text-[11px]`} />
              {tab.label}
              {isActive && (
                <motion.span
                  layoutId="activeEventTabPill"
                  className="absolute inset-0 rounded-full border-2 border-[#8B1C1C]/20"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Category-grouped sections when "all" is selected, flat grid otherwise */}
      {activeTab === "all" ? (
        <div className="flex flex-col gap-14">
          {categories.map((cat) => {
            const items = EVENTS_COMMUNITY_DATA.filter((d) => d.category === cat);
            const meta = CATEGORY_META[cat];
            return (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
              >
                {/* Category sub-header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${meta.gradient} flex items-center justify-center text-white text-xs shadow-md`}>
                    <i className={meta.icon} />
                  </div>
                  <h4 className="text-lg font-black text-[#191919] uppercase tracking-wide font-sans">
                    {meta.label}
                  </h4>
                  <div className="flex-1 h-px bg-[#E8E8E8] ml-2" />
                  <span className="text-[11px] font-bold text-[#696969] bg-[#F9F9F9] px-2.5 py-0.5 rounded-full">
                    {items.length}
                  </span>
                </div>

                {/* Items grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {items.map((item, idx) => (
                    <EventCard
                      key={item.id}
                      item={item}
                      index={idx}
                      isHovered={hoveredId === item.id}
                      onHover={setHoveredId}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Filtered flat grid with AnimatePresence */
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, idx) => (
              <EventCard
                key={item.id}
                item={item}
                index={idx}
                isHovered={hoveredId === item.id}
                onHover={setHoveredId}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

/* ─── Individual Event Card with hover micro-animations ─── */
function EventCard({
  item,
  index,
  isHovered,
  onHover,
}: {
  item: typeof EVENTS_COMMUNITY_DATA[number];
  index: number;
  isHovered: boolean;
  onHover: (id: string | null) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onMouseEnter={() => onHover(item.id)}
      onMouseLeave={() => onHover(null)}
      className="bg-white border border-[#E8E8E8] rounded-xl p-5 flex flex-col gap-4 relative overflow-hidden shadow-[0_1px_6px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.07)] hover:-translate-y-1 transition-all duration-300 group cursor-default"
    >
      {/* Top-left accent bar — animated width on hover */}
      <motion.div
        className="absolute top-0 left-0 h-[3px] rounded-b-full"
        style={{ backgroundColor: item.accent }}
        initial={{ width: "30%" }}
        animate={{ width: isHovered ? "100%" : "30%" }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      />

      {/* Icon + Category badge row */}
      <div className="flex items-center justify-between">
        <motion.div
          animate={{ rotate: isHovered ? 12 : 0, scale: isHovered ? 1.15 : 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
          style={{ backgroundColor: item.accent }}
        >
          <i className={`${item.icon} text-sm`} />
        </motion.div>
        <span
          className="text-[9px] uppercase font-black tracking-widest px-2 py-0.5 rounded-full border"
          style={{
            color: item.accent,
            borderColor: `${item.accent}33`,
            backgroundColor: `${item.accent}0D`,
          }}
        >
          {item.category}
        </span>
      </div>

      {/* Name */}
      <h5 className="text-[15px] font-black text-[#191919] leading-snug tracking-tight font-sans group-hover:text-[#8B1C1C] transition-colors duration-300">
        {item.name}
      </h5>

      {/* Role */}
      <p className="text-[12px] font-bold text-[#8B1C1C]/75 italic font-sans -mt-2">
        {item.role}
      </p>

      {/* Description — revealed on hover with smooth height animation */}
      <AnimatePresence>
        {isHovered && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="text-[13px] font-medium text-[#696969] leading-relaxed overflow-hidden"
          >
            {item.description}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Bottom decorative floating particles (lively micro-animation) */}
      <div className="absolute bottom-2 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block w-1 h-1 rounded-full"
            style={{ backgroundColor: item.accent }}
            animate={{
              y: [0, -4, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              repeat: Infinity,
              duration: 1.2,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
