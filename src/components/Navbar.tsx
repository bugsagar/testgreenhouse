"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AuthModal from "./AuthModal";

interface NavbarProps {
  variant?: "transparent" | "glass";
}

export default function Navbar({ variant = "glass" }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isTransparent = variant === "transparent" && !scrolled;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-6"
          : "bg-white/90 backdrop-blur-md border-b border-black/5 py-4 shadow-sm"
      }`}
    >
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-5">
        <div className="flex items-center gap-10 flex-1">
          <Link
            href="/"
            className={`font-jakarta font-bold text-2xl tracking-tight shrink-0 transition-colors ${
              isTransparent ? "text-white" : "text-forest-deepest"
            }`}
          >
            Greenhouse
          </Link>

          <div
            className={`hidden md:flex items-center rounded-full px-5 py-2.5 w-full max-w-[384px] transition-colors border ${
              isTransparent
                ? "bg-white/20 border-white/30 backdrop-blur-sm"
                : "bg-[#F4F3F1] border-black/5 shadow-inner"
            }`}
          >
            <svg
              className={`w-4 h-4 mr-2 ${
                isTransparent ? "text-white" : "text-[#555F72]"
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
            <input
              type="text"
              placeholder="Search fresh harvests..."
              className={`bg-transparent outline-none text-sm w-full font-manrope ${
                isTransparent
                  ? "text-white placeholder:text-white/80"
                  : "text-[#555F72] placeholder:text-[#555F72]"
              }`}
            />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/fresh-picks"
              className={`nav-link font-jakarta font-semibold text-base pb-1.5 transition-colors ${
                isTransparent ? "text-white" : "text-forest-deepest"
              }`}
            >
              Fresh Picks
            </Link>
            <Link
              href="/farmers"
              className={`nav-link font-satoshi font-bold text-base pb-1.5 transition-colors ${
                isTransparent ? "text-white" : "text-forest-deepest"
              }`}
            >
              Our Farmers
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0 relative">
          <button
            className={`btn-pop font-manrope font-semibold text-sm px-6 py-2.5 rounded-full whitespace-nowrap transition-colors ${
              isTransparent
                ? "bg-white text-forest-deep"
                : "bg-forest-deep text-white"
            }`}
          >
            Sell my vegetables
          </button>
          <button
            type="button"
            onClick={() => setShowProfileMenu(true)}
            className={`w-8 h-8 rounded-full flex items-center justify-center overflow-hidden border transition-colors cursor-pointer relative z-10 ${
              isTransparent
                ? "bg-white/20 border-white/40"
                : "bg-forest-deep/10 border-forest-deep/20"
            }`}
          >
            <svg
              className={`w-4 h-4 pointer-events-none ${isTransparent ? "text-white" : "text-[#555F72]"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
          </button>

          <AuthModal 
            isOpen={showProfileMenu} 
            onClose={() => setShowProfileMenu(false)} 
          />
        </div>
      </div>
    </nav>
  );
}
