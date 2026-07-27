import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function FarmersPage() {
  const farmersList = [
    {
      id: "santhosh",
      name: "Santhosh Kumar",
      location: "Wayanad, Kerala",
      rating: 4.9,
      image: "/assets/farmer-santhosh.png",
      bio: "Farming has been in our family for 4 generations. We believe in growing food the way nature intended - without harsh chemicals and with utmost respect for the soil.",
      tags: ["Certified Organic", "Pesticide Free"]
    },
    {
      id: "meenakshi",
      name: "Meenakshi",
      location: "Palakkad, Kerala",
      rating: 4.8,
      image: "/assets/farmer-meenakshi.png",
      bio: "We specialize in native vegetable varieties. Every harvest from our 5-acre farm is carefully handpicked and packed with love.",
      tags: ["Native Seeds", "Regenerative"]
    },
    {
      id: "rajesh",
      name: "Rajesh Farm",
      location: "Idukki, Kerala",
      rating: 4.7,
      image: "/assets/farmer-rajesh.png",
      bio: "Our focus is on spices and seasonal fruits. Cultivating the best quality produce using sustainable practices passed down through generations.",
      tags: ["Spices", "Fair Trade"]
    }
  ];

  return (
    <main className="min-h-screen bg-cream">
      <Navbar variant="glass" />

      {/* ============ BREADCRUMB ============ */}
      <div className="max-w-[1280px] mx-auto px-5 pt-28 pb-4">
        <div className="flex items-center gap-2 font-manrope text-sm text-[#71717A]">
          <Link href="/" className="hover:text-forest-deepest transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-forest-deepest font-semibold">Our Farmers</span>
        </div>
      </div>

      {/* ============ PAGE HEADER ============ */}
      <div className="max-w-[1280px] mx-auto px-5 mb-12">
        <h1 className="font-satoshi text-forest-deepest text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Meet Our Farmers
        </h1>
        <p className="font-manrope text-[#71717A] text-lg max-w-[600px]">
          Discover the dedicated individuals growing your food. We partner with local farmers who are committed to sustainable, organic, and ethical farming practices.
        </p>
      </div>

      {/* ============ FARMERS LIST ============ */}
      <section className="max-w-[1280px] mx-auto px-5 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {farmersList.map((farmer, idx) => (
            <Link href={`/farmer/${farmer.id}`} key={idx} className="group card-hover bg-white rounded-3xl overflow-hidden border border-black/5 flex flex-col h-full shadow-sm">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={farmer.image}
                  alt={farmer.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  unoptimized
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 50%)",
                  }}
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-forest-deepest font-satoshi font-bold text-sm px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm">
                  ★ {farmer.rating}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap gap-2 mb-3">
                  {farmer.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-[#E6F3E6] text-forest-green font-manrope font-semibold text-[10px] uppercase tracking-wider px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="font-jakarta font-bold text-2xl text-forest-deepest mb-1 group-hover:text-forest-green transition-colors">
                  {farmer.name}
                </h3>
                
                <div className="flex items-center gap-1.5 font-manrope text-[#71717A] text-sm mb-4">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  {farmer.location}
                </div>
                
                <p className="font-manrope text-[#71717A] text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                  {farmer.bio}
                </p>
                
                <div className="mt-auto">
                  <div className="btn-pop w-full bg-[#F4F3F1] group-hover:bg-forest-deep group-hover:text-white text-forest-deepest font-manrope font-bold text-sm rounded-full py-3 flex items-center justify-center gap-2 transition-colors duration-300">
                    View Farm Profile
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ BECOME A FARMER CTA ============ */}
      <section className="bg-forest-deepest py-16 md:py-24">
        <div className="max-w-[800px] mx-auto px-5 text-center flex flex-col items-center">
          <h2 className="font-jakarta font-bold text-white text-3xl md:text-4xl mb-4">
            Are you a local farmer?
          </h2>
          <p className="font-manrope text-white/80 text-lg mb-8 max-w-[600px]">
            Join Greenhouse to connect directly with conscious consumers. Pre-sell your harvest, eliminate waste, and build a dedicated community around your farm.
          </p>
          <Link href="/signup" className="btn-pop bg-[#AAF771] text-[#003B22] font-satoshi font-bold text-lg px-8 py-4 rounded-full flex items-center gap-2">
            Sell my vegetables
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
