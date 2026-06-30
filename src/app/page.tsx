import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Navigation Bar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. About Section */}
      <About />

      {/* 4. Empty anchor section targets to support smooth scrolling */}
      <div id="achievements" className="h-[30vh] bg-off-white border-t border-light-gray" />
      <div id="experience" className="h-[30vh] bg-white border-t border-light-gray" />
      <div id="skills" className="h-[30vh] bg-off-white border-t border-light-gray" />
      <div id="contact" className="h-[30vh] bg-white border-t border-light-gray" />
    </div>
  );
}
