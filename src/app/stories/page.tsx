"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function StoriesPage() {
  const stories = [
    {
      id: 1,
      farmer: "Santhosh Kumar",
      title: "Morning Harvest in Wayanad",
      views: "1.2k",
      time: "2h ago",
      image: "/assets/hero-farm.png",
      avatar: "/assets/avatar.png"
    },
    {
      id: 2,
      farmer: "Meenakshi",
      title: "How we grow organic tomatoes without pesticides",
      views: "856",
      time: "5h ago",
      image: "/assets/farmer-meenakshi.png",
      avatar: "/assets/farmer-santhosh.png"
    },
    {
      id: 3,
      farmer: "Rajesh Farm",
      title: "Meeting the new calves!",
      views: "3.4k",
      time: "1d ago",
      image: "/assets/farmer-rajesh.png",
      avatar: "/assets/avatar.png"
    },
    {
      id: 4,
      farmer: "Santhosh Kumar",
      title: "Packing your fresh inji orders 🌿",
      views: "2.1k",
      time: "1d ago",
      image: "/assets/info-local.png",
      avatar: "/assets/avatar.png"
    }
  ];

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {/* Dark theme Navbar for stories page */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 py-4 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between px-5">
          <Link href="/" className="font-jakarta font-bold text-2xl tracking-tight text-white flex items-center gap-2 hover:text-[#AAF771] transition-colors">
            <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            Back to Home
          </Link>
          <div className="text-white font-manrope font-semibold text-lg hidden md:block">
            Farmer Stories
          </div>
          <Link href="/fresh-picks" className="btn-pop bg-[#AAF771] text-[#003B22] font-manrope font-bold text-sm px-6 py-2 rounded-full whitespace-nowrap">
            Shop Harvests
          </Link>
        </div>
      </nav>

      {/* ============ STORIES GRID ============ */}
      <section className="max-w-[1280px] mx-auto px-5 pt-32 pb-24">
        
        <div className="text-center mb-12">
          <h1 className="font-satoshi text-white text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Stories from the Soil
          </h1>
          <p className="font-manrope text-white/60 text-lg max-w-[500px] mx-auto">
            Experience the daily life of our farmers. Unfiltered, authentic, and grown with love.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((story) => (
            <div key={story.id} className="relative aspect-[9/16] rounded-3xl overflow-hidden group cursor-pointer shadow-2xl card-hover bg-[#1A1A1A]">
              <Image
                src={story.image}
                alt={story.title}
                fill
                className="object-cover opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700"
                unoptimized
              />
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0) 100%)",
                }}
              />
              
              {/* Top info */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md rounded-full px-2 py-1 border border-white/10">
                  <Image src={story.avatar} width={24} height={24} alt="Avatar" className="rounded-full" unoptimized />
                  <span className="font-manrope text-white font-medium text-xs pr-2">{story.farmer}</span>
                </div>
                <div className="bg-black/40 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10">
                  <span className="font-manrope text-white font-medium text-xs">{story.time}</span>
                </div>
              </div>

              {/* Play Button Overlay (Visible on Hover) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4 4l12 6-12 6z"></path>
                  </svg>
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-6 left-5 right-5 z-10">
                <h2 className="font-satoshi font-bold text-white text-xl leading-tight mb-3 line-clamp-2">
                  {story.title}
                </h2>
                <div className="flex items-center gap-4 font-manrope text-white/70 text-sm">
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    {story.views}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                    Like
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Minimal Footer for Stories Page */}
      <footer className="border-t border-white/10 py-8 text-center bg-[#0A0A0A]">
        <p className="font-manrope text-white/40 text-sm">
          © 2024 The Digital Greenhouse. Cultivating a fresher future.
        </p>
      </footer>
    </main>
  );
}
