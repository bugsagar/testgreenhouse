import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";

export default function FreshPicksPage() {
  const allProducts = [
    {
      id: "fresh-nadan-inji",
      name: "Fresh nadan inji",
      farmer: "Santhosh Kumar",
      price: 200,
      originalPrice: 300,
      discount: "20% off",
      image: "/assets/product1.png",
      bgColor: "#F6F6F6",
      category: "Spices"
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
      category: "Vegetables"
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
      category: "Vegetables"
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
      category: "Vegetables"
    },
    {
      id: "raw-mango",
      name: "Raw Mango",
      farmer: "Rajesh",
      price: 150,
      image: "/assets/category-fruits.png",
      bgColor: "#F6F6F6",
      category: "Fruits"
    },
    {
      id: "lady-finger",
      name: "Lady Finger",
      farmer: "Meenakshi",
      price: 80,
      originalPrice: 100,
      discount: "20% off",
      image: "/assets/category-veg.png",
      bgColor: "#F6F6F6",
      category: "Vegetables"
    },
    {
      id: "red-chilli",
      name: "Red Chilli",
      farmer: "Santhosh Kumar",
      price: 300,
      image: "/assets/product3.png",
      bgColor: "#F6F6F6",
      category: "Spices"
    },
    {
      id: "tomatoes",
      name: "Fresh Tomatoes",
      farmer: "Santhosh Kumar",
      price: 120,
      image: "/assets/product-beetroot.png",
      bgColor: "#F6F6F6",
      category: "Vegetables"
    }
  ];

  const categories = ["All", "Vegetables", "Fruits", "Spices", "Dairy"];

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
          <span className="text-forest-deepest font-semibold">Fresh Picks</span>
        </div>
      </div>

      {/* ============ PAGE HEADER ============ */}
      <div className="max-w-[1280px] mx-auto px-5 mb-8">
        <h1 className="font-satoshi text-forest-deepest text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Fresh Picks
        </h1>
        <p className="font-manrope text-[#71717A] text-lg max-w-[600px]">
          Discover the freshest harvest from our local farmers. Pre-order now to guarantee you get the best of the season, delivered straight from the farm to your table.
        </p>
      </div>

      {/* ============ FILTERS & PRODUCTS ============ */}
      <section className="max-w-[1280px] mx-auto px-5 pb-24">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 shrink-0">
            <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm sticky top-28">
              <h3 className="font-jakarta font-bold text-lg text-forest-deepest mb-4">Categories</h3>
              <div className="flex flex-col gap-3">
                {categories.map((cat, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${idx === 0 ? 'bg-forest-deep border-forest-deep text-white' : 'border-[#E5E7EB] bg-white group-hover:border-forest-deep'}`}>
                      {idx === 0 && (
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                      )}
                    </div>
                    <span className={`font-manrope text-sm ${idx === 0 ? 'text-forest-deepest font-semibold' : 'text-[#71717A] group-hover:text-forest-deepest'}`}>
                      {cat}
                    </span>
                  </label>
                ))}
              </div>

              <hr className="my-6 border-black/5" />

              <h3 className="font-jakarta font-bold text-lg text-forest-deepest mb-4">Price Range</h3>
              <div className="flex flex-col gap-4">
                <input type="range" className="w-full accent-forest-deep" min="0" max="1000" defaultValue="1000" />
                <div className="flex items-center justify-between font-manrope text-sm text-[#71717A]">
                  <span>₹0</span>
                  <span>₹1000+</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="font-manrope text-[#71717A] text-sm">Showing {allProducts.length} products</p>
              <div className="flex items-center gap-2">
                <span className="font-manrope text-[#71717A] text-sm">Sort by:</span>
                <select className="bg-white border border-black/5 rounded-lg px-3 py-1.5 font-manrope text-sm text-forest-deepest outline-none cursor-pointer">
                  <option>Latest Harvest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Popularity</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {allProducts.map((p, i) => (
                <div key={i} className="fade-in visible" style={{ transitionDelay: `${i * 50}ms` }}>
                  <ProductCard
                    id={p.id}
                    name={p.name}
                    farmer={p.farmer}
                    price={p.price}
                    originalPrice={p.originalPrice}
                    discount={p.discount}
                    image={p.image}
                    bgColor={p.bgColor}
                  />
                </div>
              ))}
            </div>
            
            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 text-[#71717A] hover:border-forest-deep hover:text-forest-deepest transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-forest-deep text-white font-manrope font-bold text-sm">
                  1
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 text-forest-deepest font-manrope font-semibold text-sm hover:border-forest-deep hover:text-forest-deepest transition-colors">
                  2
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 text-forest-deepest font-manrope font-semibold text-sm hover:border-forest-deep hover:text-forest-deepest transition-colors">
                  3
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center border border-black/10 text-[#71717A] hover:border-forest-deep hover:text-forest-deepest transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
