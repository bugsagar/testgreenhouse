"use client";
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!mounted || !isOpen) return null;

  const modal = (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      style={{ zIndex: 99999 }}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-[420px] mx-4 p-8 relative shadow-2xl"
        style={{ animation: "modalIn 0.2s ease-out" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 transition-colors text-black/50 hover:text-black"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Greenhouse logo */}
        <div className="mb-6">
          <span className="font-jakarta font-bold text-xl text-forest-deepest">🌿 Greenhouse</span>
        </div>

        <h2 className="font-satoshi font-bold text-2xl text-forest-deepest mb-1">
          {isLogin ? "Welcome back" : "Create account"}
        </h2>
        <p className="font-manrope text-[#71717A] text-sm mb-6">
          {isLogin
            ? "Sign in to manage your pre-orders."
            : "Join and connect directly with local farmers."}
        </p>

        {/* Google Login */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 bg-white border border-black/10 text-[#1a1a1a] font-manrope font-semibold text-sm rounded-xl py-3 hover:bg-[#F4F3F1] transition-colors shadow-sm mb-4"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-black/10" />
          <span className="font-manrope text-xs text-[#71717A] uppercase tracking-wider">or</span>
          <div className="h-px flex-1 bg-black/10" />
        </div>

        {/* Form */}
        <form className="flex flex-col gap-3 font-manrope" onSubmit={(e) => e.preventDefault()}>
          {!isLogin && (
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-forest-deepest">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                className="border border-black/10 rounded-xl px-4 py-3 outline-none focus:border-forest-green transition-colors text-sm"
              />
            </div>
          )}
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-forest-deepest">Email</label>
            <input
              type="email"
              placeholder="hello@example.com"
              className="border border-black/10 rounded-xl px-4 py-3 outline-none focus:border-forest-green transition-colors text-sm"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-forest-deepest">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="border border-black/10 rounded-xl px-4 py-3 outline-none focus:border-forest-green transition-colors text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-forest-deep text-white font-bold text-sm rounded-xl py-3.5 mt-1 hover:bg-forest-deepest transition-colors"
          >
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <p className="font-manrope text-xs text-center text-[#71717A] mt-5">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="ml-1.5 font-bold text-forest-green hover:underline"
          >
            {isLogin ? "Sign up" : "Log in"}
          </button>
        </p>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.95) translateY(8px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );

  return createPortal(modal, document.body);
}
