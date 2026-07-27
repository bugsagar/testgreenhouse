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
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change / scroll
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isTransparent = variant === "transparent" && !scrolled;

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isTransparent
            ? "bg-transparent py-6"
            : "bg-white/90 backdrop-blur-md border-b border-black/5 py-4 shadow-sm"
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 px-5">
          {/* Logo */}
          <Link
            href="/"
            className={`font-jakarta font-bold text-2xl tracking-tight shrink-0 transition-colors ${
              isTransparent ? "text-white" : "text-forest-deepest"
            }`}
          >
            Greenhouse
          </Link>

          {/* Search bar – desktop only */}
          <div
            className={`hidden md:flex items-center rounded-full px-5 py-2.5 w-full max-w-[384px] transition-colors border ${
              isTransparent
                ? "bg-white/20 border-white/30 backdrop-blur-sm"
                : "bg-[#F4F3F1] border-black/5 shadow-inner"
            }`}
          >
            <svg
              className={`w-4 h-4 mr-2 shrink-0 ${isTransparent ? "text-white" : "text-[#555F72]"}`}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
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

          {/* Desktop nav links */}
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

          {/* Desktop right buttons */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <button
              className={`btn-pop font-manrope font-semibold text-sm px-6 py-2.5 rounded-full whitespace-nowrap transition-colors ${
                isTransparent ? "bg-white text-forest-deep" : "bg-forest-deep text-white"
              }`}
            >
              Sell my vegetables
            </button>
            <button
              type="button"
              onClick={() => setShowProfileMenu(true)}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                isTransparent
                  ? "bg-white/20 border-white/40"
                  : "bg-forest-deep/10 border-forest-deep/20"
              }`}
            >
              <svg
                className={`w-4 h-4 pointer-events-none ${isTransparent ? "text-white" : "text-[#555F72]"}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
          </div>

          {/* Mobile burger button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-full border transition-colors shrink-0 ${
              isTransparent ? "border-white/40 bg-white/10" : "border-black/10 bg-black/5"
            }`}
            aria-label="Toggle menu"
          >
            <span className={`block w-4 h-0.5 transition-all duration-300 ${isTransparent ? "bg-white" : "bg-forest-deepest"} ${menuOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`block w-4 h-0.5 mt-1 transition-all duration-300 ${isTransparent ? "bg-white" : "bg-forest-deepest"} ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-4 h-0.5 mt-1 transition-all duration-300 ${isTransparent ? "bg-white" : "bg-forest-deepest"} ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`} />
          </button>
        </div>
      </nav>

      {/* ===== MOBILE MENU DRAWER ===== */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-[80vw] max-w-[320px] bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/5">
          <span className="font-jakarta font-bold text-xl text-forest-deepest">🌿 Greenhouse</span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black/50 hover:bg-black/10 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Mobile search */}
        <div className="px-6 pt-5">
          <div className="flex items-center bg-[#F4F3F1] border border-black/5 rounded-full px-4 py-2.5">
            <svg className="w-4 h-4 mr-2 text-[#555F72] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input type="text" placeholder="Search fresh harvests..." className="bg-transparent outline-none text-sm w-full font-manrope text-[#555F72] placeholder:text-[#555F72]" />
          </div>
        </div>

        {/* Nav Links */}
        <div className="flex flex-col px-6 pt-6 gap-1 flex-1">
          <Link
            href="/fresh-picks"
            onClick={() => setMenuOpen(false)}
            className="font-jakarta font-semibold text-lg text-forest-deepest py-3 border-b border-black/5 flex items-center justify-between"
          >
            Fresh Picks
            <svg className="w-4 h-4 text-[#71717A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/farmers"
            onClick={() => setMenuOpen(false)}
            className="font-satoshi font-bold text-lg text-forest-deepest py-3 border-b border-black/5 flex items-center justify-between"
          >
            Our Farmers
            <svg className="w-4 h-4 text-[#71717A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/stories"
            onClick={() => setMenuOpen(false)}
            className="font-satoshi font-bold text-lg text-forest-deepest py-3 border-b border-black/5 flex items-center justify-between"
          >
            Stories
            <svg className="w-4 h-4 text-[#71717A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Bottom action buttons */}
        <div className="px-6 pb-10 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => { setShowProfileMenu(true); setMenuOpen(false); }}
            className="w-full flex items-center justify-center gap-2 border border-forest-deep text-forest-deep font-manrope font-bold text-sm rounded-full py-3 hover:bg-forest-deep hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Login / Sign Up
          </button>
          <button
            className="w-full bg-forest-deep text-white font-manrope font-bold text-sm rounded-full py-3 hover:bg-forest-deepest transition-colors"
          >
            Sell my vegetables
          </button>
        </div>
      </div>

      <AuthModal
        isOpen={showProfileMenu}
        onClose={() => setShowProfileMenu(false)}
      />
    </>
  );
}
