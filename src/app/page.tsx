import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const products = [
    {
      id: "fresh-nadan-inji",
      name: "Fresh nadan inji",
      farmer: "Santhosh Kumar",
      price: 200,
      originalPrice: 300,
      discount: "20% off",
      image: "/assets/product1.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "beetroot",
      name: "Beetroot",
      farmer: "Santhosh Kumar",
      price: 250,
      originalPrice: 320,
      discount: "18% off",
      image: "/assets/product-beetroot.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "mushroom",
      name: "Mushroom",
      farmer: "Meenakshi",
      price: 200,
      originalPrice: 300,
      discount: "10% off",
      image: "/assets/product2.png",
      bgColor: "#F6F6F6",
    },
    {
      id: "cauliflower",
      name: "Cauliflower",
      farmer: "Meenakshi",
      price: 250,
      originalPrice: 320,
      discount: "18% off",
      image: "/assets/product-cauliflower.png",
      bgColor: "#F6F6F6",
    },
  ];

  return (
    <main className="min-h-screen">
      <Navbar variant="transparent" />

      {/* ============ HERO ============ */}
      <section className="relative w-full overflow-hidden bg-peach">
        <div className="absolute inset-0">
          <Image
            src="/assets/hero-farm.png"
            alt="Farm field at golden hour"
            fill
            className="object-cover"
            unoptimized
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(1,17,37,0.82) 5%, rgba(1,17,37,0.05) 78%, rgba(1,17,37,0) 100%)",
            }}
          />
        </div>

        <div className="relative z-20 max-w-[1280px] mx-auto px-5 pt-32 pb-28 md:pt-40 md:pb-40">
          <div className="max-w-[520px]">
            <h1 className="font-satoshi text-white text-[42px] md:text-[64px] leading-[1.05] tracking-[-1.5px] mb-4">
              Hear the voices
              <br />
              behind your food
            </h1>
            <p className="font-satoshi text-white/80 text-lg md:text-[28px] leading-[1.25] mb-8">
              Real stories from local home farmers growing with love
            </p>
            <Link
              href="/#fresh-picks"
              className="btn-pop bg-white text-[#003B22] font-satoshi font-medium text-lg md:text-[20px] rounded-full px-7 py-3.5 inline-flex items-center gap-2"
            >
              Explore Stories
              <svg
                className="w-4 h-4 fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ WHAT YOU'LL FIND ============ */}
      <section className="bg-cream py-16 md:py-24">
        <div className="max-w-[1216px] mx-auto px-5 flex flex-col items-center gap-12">
          <div className="text-center">
            <h2 className="font-jakarta font-bold text-forest-deep text-3xl md:text-[36px] mb-2">
              What you'll find in Greenhouse
            </h2>
            <p className="font-manrope text-[#3F4942] text-lg">
              Meet the stewards of your soil.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8 w-full">
            {/* Fruits card */}
            <div className="relative rounded-[20px] overflow-hidden h-[220px] md:h-[194px] bg-[#FFDF8F] card-hover cursor-pointer group">
              <Image
                src="/assets/category-fruits.png"
                alt="Fresh fruits"
                width={300}
                height={200}
                className="absolute right-0 top-0 h-full w-[60%] object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 text-forest-deepest">
                <div>
                  <p className="font-satoshi text-3xl md:text-[36px] tracking-tight leading-tight">
                    Fruits
                  </p>
                  <p className="font-satoshi text-sm md:text-base">
                    Fresh and ripe fruits
                  </p>
                </div>
                <button className="btn-pop bg-forest-deep text-white font-manrope font-bold text-sm rounded-full px-5 py-2.5 flex items-center justify-center gap-2 w-fit">
                  Pre-book Now
                </button>
              </div>
            </div>

            {/* Vegetables card */}
            <div className="relative rounded-[20px] overflow-hidden h-[220px] md:h-[194px] bg-[#E6E68E] card-hover cursor-pointer group">
              <Image
                src="/assets/category-veg.png"
                alt="Fresh vegetables"
                width={300}
                height={200}
                className="absolute right-0 top-0 h-full w-[55%] object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3.5 text-forest-deepest">
                <div>
                  <p className="font-satoshi text-3xl md:text-[36px] tracking-tight leading-tight">
                    Vegetables
                  </p>
                  <p className="font-satoshi text-sm md:text-base">
                    Freshly harvested from the farms
                  </p>
                </div>
                <button className="btn-pop bg-forest-deep text-white font-manrope font-bold text-sm rounded-full px-5 py-2.5 flex items-center justify-center gap-2 w-fit">
                  Pre-book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FRESH PICKS ============ */}
      <section id="fresh-picks" className="bg-white py-16 md:py-24 fade-in visible">
        <div className="max-w-[1536px] mx-auto px-5 md:px-8 flex flex-col gap-10 md:gap-12">
          <div className="flex items-center justify-between">
            <h2 className="font-jakarta font-bold text-forest-deep text-3xl md:text-[36px]">
              Fresh Picks
            </h2>
            <Link
              href="/fresh-picks"
              className="font-manrope font-bold text-forest-deep text-lg flex items-center gap-2 hover:gap-3 transition-all"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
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

      {/* ============ HOW IT WORKS ============ */}
      <section className="bg-forest-green py-16 md:py-24">
        <div className="max-w-[1536px] mx-auto px-5 flex flex-col items-center gap-10 md:gap-12">
          <div className="text-center">
            <h2 className="font-jakarta font-bold text-cream text-3xl md:text-[44px] mb-2">
              How It Works
            </h2>
            <p className="font-manrope text-[#F0F0F0] text-lg">
              Meet the stewards of your soil.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 w-full">
            <div className="rounded-[24px] overflow-hidden bg-[#CCE59D] card-hover">
              <div className="h-[220px] md:h-[272px] overflow-hidden">
                <Image
                  src="/assets/info-local.png"
                  alt="Choose Local"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="flex flex-col items-center text-center gap-2 px-6 py-7">
                <h3 className="font-satoshi text-forest-deepest text-3xl tracking-tight">
                  Choose Local
                </h3>
                <p className="font-dmsans text-forest-deepest text-base max-w-[280px]">
                  Find clean, homegrown produce from farmers near you.
                </p>
              </div>
            </div>
            <div className="rounded-[24px] overflow-hidden bg-[#CCE59D] card-hover">
              <div className="h-[220px] md:h-[272px] overflow-hidden">
                <Image
                  src="/assets/farmer-rajesh.png"
                  alt="Book in Advance"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="flex flex-col items-center text-center gap-2 px-6 py-7">
                <h3 className="font-satoshi text-forest-deepest text-3xl tracking-tight">
                  Book in Advance
                </h3>
                <p className="font-dmsans text-forest-deepest text-base max-w-[280px]">
                  Order before harvest to ensure freshness and reduce waste.
                </p>
              </div>
            </div>
            <div className="rounded-[24px] overflow-hidden bg-[#CCE59D] card-hover">
              <div className="h-[220px] md:h-[249px] overflow-hidden">
                <Image
                  src="/assets/info-food.png"
                  alt="Enjoy Real Food"
                  width={400}
                  height={300}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="flex flex-col items-center text-center gap-2 px-6 py-7">
                <h3 className="font-satoshi text-forest-deepest text-3xl tracking-tight">
                  Enjoy Real Food
                </h3>
                <p className="font-dmsans text-forest-deepest text-base max-w-[280px]">
                  Receive freshly harvested vegetables at your doorstep.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ OUR FARMERS ============ */}
      <section id="farmers" className="py-16 md:py-24 bg-[#F4F3F1]">
        <div className="max-w-[1536px] mx-auto px-5 flex flex-col gap-10 md:gap-12">
          <div>
            <h2 className="font-jakarta font-bold text-forest-deep text-3xl md:text-[36px] mb-2">
              Our Farmers
            </h2>
            <p className="font-manrope text-[#3F4942] text-lg">
              Meet the stewards of your soil.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            <Link href="/farmer/santhosh" className="card-hover relative rounded-[24px] overflow-hidden aspect-[4/5] shadow-sm block group">
              <Image
                src="/assets/farmer-santhosh.png"
                alt="Santhosh"
                fill
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(96,63,51,0.9) 0%, rgba(96,63,51,0.2) 50%, rgba(96,63,51,0) 100%)",
                }}
              />
              <span className="absolute top-6 left-6 bg-[#AAF771] text-[#377200] font-manrope font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md">
                Certified Organic
              </span>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="font-manrope font-bold text-[#AAF771] text-sm mb-1">4.2/5</p>
                <h3 className="font-jakarta font-bold text-3xl mb-1">Santhosh</h3>
                <p className="font-manrope font-medium text-white/80">Wayanad, Kerala</p>
              </div>
            </Link>

            <Link href="/farmer/meenakshi" className="card-hover relative rounded-[24px] overflow-hidden aspect-[4/5] shadow-sm block group">
              <Image
                src="/assets/farmer-meenakshi.png"
                alt="Meenakshi"
                fill
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(96,63,51,0.9) 0%, rgba(96,63,51,0.2) 50%, rgba(96,63,51,0) 100%)",
                }}
              />
              <span className="absolute top-6 left-6 bg-[#AAF771] text-[#377200] font-manrope font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-md">
                Certified Organic
              </span>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="font-manrope font-bold text-[#AAF771] text-sm mb-1">4.1/5</p>
                <h3 className="font-jakarta font-bold text-3xl mb-1">Meenakshi</h3>
                <p className="font-manrope font-medium text-white/80">Palakkad, Kerala</p>
              </div>
            </Link>

            <div className="card-hover relative rounded-[24px] overflow-hidden aspect-[4/5] shadow-sm">
              <Image
                src="/assets/quote-bg.png"
                alt="Quote"
                fill
                className="absolute inset-0 w-full h-full object-cover"
                unoptimized
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(2,44,34,0.8), rgba(2,44,34,0))",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <p className="font-jakarta font-semibold italic text-white text-2xl text-center leading-relaxed">
                  "Connecting you to the roots of every harvest."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
