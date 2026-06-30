"use client";

import React, { useState, useEffect } from "react";
import { PORTFOLIO_DATA } from "@/constant/portfolio";
import { NavItem } from "@/model/portfolio";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Header scroll state
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Active section calculation
      const scrollPosition = window.scrollY + 120; // Offset for navbar height
      const sections = ["home", "about", "achievements", "experience", "skills", "contact"];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, // Offset for navbar
        behavior: "smooth",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled
          ? "bg-white/95 backdrop-blur-md py-4 shadow-sm border-b border-light-gray text-text-primary"
          : "bg-transparent py-6 text-white"
        }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2 group"
        >
          <span className={`font-serif text-lg font-bold tracking-widest transition-colors duration-300 ${scrolled ? "text-primary-blue" : "text-gold-accent"
            }`}>
            BÍCH NGỌC
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {PORTFOLIO_DATA.navItems.map((item: NavItem) => {
            const targetId = item.href.replace("#", "");
            const isActive = activeSection === targetId;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-[12px] font-semibold uppercase tracking-wider transition-all duration-200 relative py-1 ${isActive
                    ? scrolled
                      ? "text-primary-blue"
                      : "text-gold-accent"
                    : scrolled
                      ? "text-text-secondary hover:text-text-primary"
                      : "text-white/70 hover:text-white"
                  }`}
              >
                {item.label}
                {isActive && (
                  <span className={`absolute bottom-0 left-0 w-full h-[2px] rounded-full transition-colors duration-300 ${scrolled ? "bg-primary-blue" : "bg-gold-accent"
                    }`} />
                )}
              </a>
            );
          })}
        </nav>

        {/* Call to Action Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className={`inline-flex items-center justify-center text-[12px] font-bold uppercase tracking-wider px-6 h-[36px] rounded-full transition-all duration-200 ${scrolled
                ? "bg-primary-blue text-white hover:bg-[#0048D9] active:bg-[#003CB8]"
                : "bg-white text-text-primary hover:bg-gold-accent hover:text-text-primary active:bg-white/90"
              }`}
          >
            Liên hệ
          </a>
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center w-10 h-10 rounded-full focus:outline-none"
          aria-label="Toggle menu"
        >
          <i className={`text-xl fas ${mobileMenuOpen
              ? "fa-times"
              : scrolled
                ? "text-text-primary fa-bars"
                : "text-white fa-bars"
            }`}></i>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[70px] left-0 w-full bg-white border-b border-light-gray py-6 px-6 flex flex-col gap-4 shadow-lg text-text-primary animate-fade-in">
          {PORTFOLIO_DATA.navItems.map((item: NavItem) => {
            const targetId = item.href.replace("#", "");
            const isActive = activeSection === targetId;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-[14px] font-bold uppercase tracking-wide py-2 border-b border-light-gray/50 ${isActive ? "text-primary-blue" : "text-text-secondary"
                  }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex items-center justify-center text-[13px] font-bold uppercase tracking-wider bg-primary-blue text-white py-3 rounded-full mt-2"
          >
            Liên hệ
          </a>
        </div>
      )}
    </header>
  );
}
