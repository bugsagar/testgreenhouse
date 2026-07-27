"use client";
import React, { useState, useEffect, use } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [qty, setQty] = useState(1);
  const [mainImg, setMainImg] = useState("/assets/product1.png");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
  }, []);

  return (
    <main className="min-h-screen">
      <Navbar variant="glass" />

      {/* ============ BREADCRUMB ============ */}
      <div className="max-w-[1280px] mx-auto px-5 py-6 mt-20">
        <div className="flex items-center gap-2 font-manrope text-sm text-[#71717A]">
          <Link href="/" className="hover:text-forest-deepest transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/#fresh-picks" className="hover:text-forest-deepest transition-colors">
            Fresh Picks
          </Link>
          <span>/</span>
          <span className="text-forest-deepest font-semibold">Fresh Nadan Inji</span>
        </div>
      </div>

      {/* ============ PRODUCT HERO ============ */}
      <section className="max-w-[1280px] mx-auto px-5 pb-16 lg:pb-24 fade-in">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Images */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden zoom-container bg-white shadow-sm border border-black/5 relative">
              <Image
                src={mainImg}
                alt="Product"
                fill
                className="object-contain zoom-img p-4"
                unoptimized
              />
              <span className="absolute top-4 left-4 bg-[#F0701E] text-white font-satoshi font-bold text-sm px-4 py-2 rounded-2xl shadow-lg">
                20% OFF
              </span>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {["/assets/product1.png", "/assets/product2.png", "/assets/product3.png", "/assets/product1.png"].map((src, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImg(src)}
                  className={`aspect-square rounded-2xl overflow-hidden border-2 bg-white transition-all thumb-btn ${
                    mainImg === src
                      ? "border-forest-deep"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={src} width={100} height={100} className="w-full h-full object-cover" alt={`Thumb ${idx}`} unoptimized />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <Image
                src="/assets/farmer-santhosh.png"
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover shadow-sm"
                alt="Farmer"
                unoptimized
              />
              <div>
                <p className="font-manrope text-sm text-[#71717A]">
                  Farmed by <span className="text-forest-deepest font-bold">Santhosh Kumar</span>
                </p>
                <div className="flex items-center gap-2 text-xs font-satoshi font-medium mt-0.5">
                  <span className="flex items-center gap-1 text-[#005D31]">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Verified Organic
                  </span>
                  <span className="text-[#A3A3A3]">&bull;</span>
                  <span className="text-[#71717A]">Wayanad, Kerala</span>
                  <span className="text-[#A3A3A3]">&bull;</span>
                  <span className="text-[#F0701E] flex items-center gap-1">★ 4.9</span>
                </div>
              </div>
            </div>

            <h1 className="font-satoshi font-bold text-4xl lg:text-[44px] text-forest-deepest leading-[1.1] tracking-tight mb-4">
              Fresh Nadan Inji
            </h1>

            <div className="flex items-end gap-3 mb-8">
              <span className="font-satoshi font-black text-4xl text-forest-deepest">₹200</span>
              <span className="font-satoshi font-bold text-2xl text-[#A3A3A3] line-through mb-1">₹300</span>
              <span className="font-manrope text-sm text-[#71717A] mb-2 ml-1">/ 500g</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8 bg-white p-5 rounded-2xl shadow-sm border border-black/5">
              <div>
                <p className="font-manrope text-xs text-[#71717A] uppercase tracking-wider mb-1">Harvest</p>
                <p className="font-satoshi font-bold text-forest-deepest text-base">Tomorrow Morning</p>
              </div>
              <div>
                <p className="font-manrope text-xs text-[#71717A] uppercase tracking-wider mb-1">Delivery</p>
                <p className="font-satoshi font-bold text-forest-deepest text-base">Friday</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-[#FFF0E7] text-[#F0701E] px-4 py-3 rounded-xl mb-8 border border-[#F0701E]/20">
              <span className="text-xl">🔥</span>
              <p className="font-satoshi font-bold text-sm">56 reservations remaining. Closing in 18 hours.</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <div className="flex items-center bg-white border border-black/10 rounded-full overflow-hidden shadow-sm h-[56px] w-full sm:w-auto">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="w-14 h-full flex items-center justify-center text-forest-deepest hover:bg-[#F4F3F1] transition text-xl font-bold"
                >
                  −
                </button>
                <input
                  type="text"
                  value={qty}
                  readOnly
                  className="w-12 h-full text-center font-satoshi font-bold text-forest-deepest outline-none bg-transparent"
                />
                <button
                  onClick={() => setQty(Math.min(10, qty + 1))}
                  className="w-14 h-full flex items-center justify-center text-forest-deepest hover:bg-[#F4F3F1] transition text-xl font-bold"
                >
                  +
                </button>
              </div>

              <button className="btn-pop flex-1 w-full bg-forest-deep text-white font-manrope font-bold text-lg h-[56px] rounded-full shadow-lg shadow-forest-deep/30 flex items-center justify-center gap-2">
                Reserve Now
              </button>

              <button className="btn-pop w-[56px] h-[56px] shrink-0 bg-white border border-black/10 rounded-full flex items-center justify-center text-forest-deepest shadow-sm hover:text-[#F0701E] hover:border-[#F0701E]/30 transition group">
                <svg className="w-6 h-6 group-hover:fill-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-[#E6F3E6] text-forest-green px-3 py-1.5 rounded-lg text-xs font-manrope font-semibold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Delivered Fresh
              </div>
              <div className="flex items-center gap-2 bg-[#E6F3E6] text-forest-green px-3 py-1.5 rounded-lg text-xs font-manrope font-semibold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> No Cold Storage
              </div>
              <div className="flex items-center gap-2 bg-[#E6F3E6] text-forest-green px-3 py-1.5 rounded-lg text-xs font-manrope font-semibold">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Direct From Farmer
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Rest of the page follows same structure... I will implement a simplified Farmer/Timeline for brevity in this single file */}
      
      {/* ============ TIMELINE ============ */}
      <section className="bg-white py-16 lg:py-24 fade-in">
        <div className="max-w-[800px] mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="font-jakarta font-bold text-forest-deepest text-3xl md:text-[36px] mb-2">Harvest Timeline</h2>
            <p className="font-manrope text-[#71717A] text-lg">Follow the journey from reserve to table.</p>
          </div>

          <div className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-6 pt-4 before:hidden md:before:block before:absolute before:top-[26px] before:left-[15%] before:right-[15%] before:h-0.5 before:bg-[#E5E7EB] before:z-0">
            
            <div className="relative flex flex-col items-center text-center group flex-1 z-10">
              <div className="w-6 h-6 rounded-full bg-[#AAF771] border-4 border-white shadow-sm mb-6 transition-transform group-hover:scale-125 outline outline-2 outline-white"></div>
              <h3 className="font-satoshi font-bold text-xl text-forest-deepest mb-1">Pre-orders Open</h3>
              <p className="font-manrope text-forest-deep font-semibold text-sm mb-3">Monday</p>
              <p className="font-manrope text-[#71717A] text-sm">Customers reserve their produce while it is still growing.</p>
            </div>
            
            <div className="relative flex flex-col items-center text-center group flex-1 z-10">
              <div className="w-6 h-6 rounded-full bg-[#F0701E] border-4 border-white shadow-sm mb-6 transition-transform group-hover:scale-125 outline outline-2 outline-white"></div>
              <h3 className="font-satoshi font-bold text-xl text-forest-deepest mb-1">Orders Close</h3>
              <p className="font-manrope text-forest-deep font-semibold text-sm mb-3">Wednesday</p>
              <p className="font-manrope text-[#71717A] text-sm">We compile the list so farmers know exactly what to pick.</p>
            </div>

            <div className="relative flex flex-col items-center text-center group flex-1 z-10">
              <div className="w-6 h-6 rounded-full bg-forest-deepest border-4 border-white shadow-sm mb-6 transition-transform group-hover:scale-125 outline outline-2 outline-white"></div>
              <h3 className="font-satoshi font-bold text-xl text-forest-deepest mb-1">Harvest Begins</h3>
              <p className="font-manrope text-forest-deep font-semibold text-sm mb-3">Thursday Morning</p>
              <p className="font-manrope text-[#71717A] text-sm">Farmers head to the fields at dawn to pick your food.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      
      {/* ============ STICKY BOTTOM BAR ============ */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-black/10 px-5 py-4 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <p className="font-satoshi font-bold text-forest-deepest text-sm">Fresh Nadan Inji</p>
            <p className="font-satoshi font-black text-forest-deepest text-xl">₹200</p>
          </div>
          <button className="flex-1 bg-forest-deep text-white font-manrope font-bold text-sm h-12 rounded-full shadow-lg flex items-center justify-center btn-pop" onClick={() => window.scrollTo({top:0, behavior:'smooth'})}>
            Reserve Now
          </button>
        </div>
      </div>
    </main>
  );
}
