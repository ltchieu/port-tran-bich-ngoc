"use client";

import React from "react";
import LeadershipExperience from "./LeadershipExperience";
import MediaExperience from "./MediaExperience";
import EventsCommunity from "./EventsCommunity";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full py-20 sm:py-24 bg-white border-t border-b border-[#E8E8E8]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
        
        {/* Main Section Header */}
        <div className="flex flex-col mb-16 select-none">
          <h2 className="text-3xl sm:text-4xl font-black text-[#191919] uppercase tracking-tight font-sans">
            EXPERIENCE
          </h2>
          <div className="w-16 h-1 bg-[#8B1C1C] mt-3 rounded-full" />
        </div>

        {/* Part 1: LEADERSHIP • AMBASSADOR • REPRESENTATION */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] px-3 py-1 rounded">
              Part 01
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#8B1C1C] uppercase tracking-tight font-sans">
              LEADERSHIP • AMBASSADOR • REPRESENTATION
            </h3>
          </div>
          <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
            Hành trình đại diện hình ảnh sinh viên UMT, quảng bá văn hóa đọc và dẫn dắt hoạt động truyền thông tại các câu lạc bộ & tổ chức xã hội uy tín.
          </p>
          
          <LeadershipExperience />
        </div>

        {/* Part 1 & 2 Horizontal Separator */}
        <div className="w-full h-px bg-[#E8E8E8] my-16 sm:my-20" />

        {/* Part 2: COMMUNICATION • MEDIA */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] px-3 py-1 rounded">
              Part 02
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#8B1C1C] uppercase tracking-tight font-sans">
              COMMUNICATION • MEDIA
            </h3>
          </div>
          <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
            Hoạt động sáng tạo nội dung đa nền tảng, thiết kế kế hoạch truyền thông tích hợp và sản xuất sản phẩm video clip sự kiện thực tế.
          </p>
          
          <MediaExperience />
        </div>

        {/* Part 2 & 3 Horizontal Separator */}
        <div className="w-full h-px bg-[#E8E8E8] my-16 sm:my-20" />

        {/* Part 3: EVENTS • COMMUNITY */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[12px] font-bold uppercase tracking-widest text-[#8B1C1C] bg-[#FFF6F2] px-3 py-1 rounded">
              Part 03
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-[#8B1C1C] uppercase tracking-tight font-sans">
              EVENTS • COMMUNITY
            </h3>
          </div>
          <p className="text-[14px] font-medium text-[#696969] max-w-3xl leading-relaxed mb-4">
            Tổ chức sự kiện, dẫn chương trình và tình nguyện cộng đồng — những hoạt động rèn luyện kỹ năng lãnh đạo, tinh thần phục vụ và khả năng kết nối con người.
          </p>
          
          <EventsCommunity />
        </div>

      </div>
    </section>
  );
}

