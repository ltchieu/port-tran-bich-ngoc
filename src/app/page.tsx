import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* 1. Navigation Bar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. About Section (Includes Biography, Timeline & Key Highlights) */}
      <About />

      {/* 4. Experience Section (Leadership, Ambassador & Representation) */}
      <Experience />

      {/* 5. Achievements & Awards Section */}
      <Achievements />

      {/* 6. Contact Section */}
      <Contact />
    </div>
  );
}

