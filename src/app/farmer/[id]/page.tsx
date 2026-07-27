import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default async function FarmerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // Mock data for the farmer (Santhosh)
  const farmer = {
    name: "Santhosh Kumar",
    location: "Wayanad, Kerala",
    rating: 4.9,
    reviews: 124,
    memberSince: "2021",
    bio: "Farming has been in our family for 4 generations. We believe in growing food the way nature intended - without harsh chemicals and with utmost respect for the soil. Every harvest from our 10-acre farm in Wayanad is carefully handpicked and packed with love.",
    certifications: ["100% Organic", "Rainwater Harvesting", "Pesticide Free"],
    heroImage: "/assets/farmer-santhosh.png",
    profileImage: "/assets/avatar.png",
  };

  const products = [
    {
      id: "fresh-nadan-inji",
      name: "Fresh Nadan Inji",
      farmer: farmer.name,
      price: 200,
      originalPrice: 300,
      discount: "20% off",
      image: "/assets/product1.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "beetroot",
      name: "Organic Beetroot",
      farmer: farmer.name,
      price: 250,
      originalPrice: 320,
      discount: "18% off",
      image: "/assets/product-beetroot.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "red-chilli",
      name: "Red Chilli",
      farmer: farmer.name,
      price: 300,
      image: "/assets/product3.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "tomatoes",
      name: "Fresh Tomatoes",
      farmer: farmer.name,
      price: 120,
      image: "/assets/product-beetroot.png",
      bgColor: "#F6F6F6",
    }
  ];

  return (
    <main className="min-h-screen bg-cream">
      <Navbar variant="transparent" />

      {/* ============ HERO SECTION ============ */}
      <section className="relative w-full h-[50vh] md:h-[65vh] overflow-hidden bg-forest-deepest">
        <Image
          src={farmer.heroImage}
          alt={farmer.name}
          fill
          className="object-cover opacity-80"
          unoptimized
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(2,44,34,1) 0%, rgba(2,44,34,0.4) 50%, rgba(2,44,34,0) 100%)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-end max-w-[1280px] mx-auto px-5 pb-12 md:pb-16 z-10">
          <div className="flex flex-col md:flex-row md:items-end gap-6 md:gap-8">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-xl shrink-0">
              <Image
                src={farmer.profileImage}
                alt={farmer.name}
                width={128}
                height={128}
                className="w-full h-full object-cover"
                unoptimized
              />
            </div>
            <div className="flex-1 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-[#AAF771] text-forest-deep font-manrope font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md">
                  Verified Farmer
                </span>
                <span className="flex items-center gap-1 text-[#F0701E] font-satoshi font-bold text-sm">
                  ★ {farmer.rating} <span className="text-white/60 font-manrope font-normal ml-1">({farmer.reviews} reviews)</span>
                </span>
              </div>
              <h1 className="font-satoshi text-4xl md:text-5xl font-bold tracking-tight mb-2">
                {farmer.name}
              </h1>
              <div className="flex items-center gap-2 font-manrope text-white/80 text-sm md:text-base">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                {farmer.location}
                <span className="mx-2">•</span>
                Member since {farmer.memberSince}
              </div>
            </div>
            <div className="shrink-0">
              <button className="btn-pop bg-white text-forest-deepest font-manrope font-bold text-sm md:text-base px-6 py-3 rounded-full flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
                Contact Farmer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTENT ============ */}
      <section className="max-w-[1280px] mx-auto px-5 py-16 md:py-24 flex flex-col lg:flex-row gap-12 lg:gap-16">
        
        {/* Left Sidebar: About & Certs */}
        <div className="w-full lg:w-1/3 flex flex-col gap-10">
          <div>
            <h2 className="font-jakarta font-bold text-forest-deepest text-2xl mb-4">Our Story</h2>
            <p className="font-manrope text-[#71717A] text-base leading-relaxed">
              {farmer.bio}
            </p>
          </div>
          
          <div>
            <h2 className="font-jakarta font-bold text-forest-deepest text-2xl mb-4">Farm Practices</h2>
            <div className="flex flex-col gap-3">
              {farmer.certifications.map((cert, i) => (
                <div key={i} className="flex items-center gap-3 bg-white border border-black/5 rounded-xl px-4 py-3 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-[#E6F3E6] text-forest-green flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span className="font-manrope text-forest-deepest font-medium text-sm">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content: Products */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-jakarta font-bold text-forest-deepest text-3xl">Upcoming Harvests</h2>
            <Link href="/fresh-picks" className="font-manrope font-semibold text-forest-deep text-sm hover:underline">
              View All 
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((p, i) => (
              <ProductCard
                key={i}
                id={p.id}
                name={p.name}
                farmer={p.farmer}
                price={p.price}
                originalPrice={p.originalPrice}
                discount={p.discount}
                image={p.image}
                bgColor={p.bgColor}
              />
            ))}
          </div>
        </div>

      </section>

      <Footer />
    </main>
  );
}
