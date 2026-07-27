import React from "react";
import Link from "next/link";
import Image from "next/image";

interface ProductProps {
  id?: string;
  name: string;
  farmer: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
  bgColor?: string;
}

export default function ProductCard({
  id = "1",
  name,
  farmer,
  price,
  originalPrice,
  discount,
  image,
  bgColor = "#F6F6F6",
}: ProductProps) {
  return (
    <Link href={`/product/${id}`} className="block h-full">
      <div
        className="card-hover rounded-[16px] overflow-hidden relative flex flex-col h-full border border-black/5"
        style={{ backgroundColor: bgColor }}
      >
        {discount && (
          <span className="absolute top-0 left-0 bg-[#F0701E] text-white font-satoshi text-sm px-4 py-2 rounded-br-2xl z-10">
            {discount}
          </span>
        )}
        <div className="h-[170px] md:h-[190px] flex items-center justify-center overflow-hidden pt-4 px-4">
          <Image
            src={image}
            alt={name}
            width={200}
            height={200}
            className="max-h-full object-contain mix-blend-multiply"
            unoptimized
          />
        </div>
        <div className="px-4 pb-4 pt-2 flex flex-col gap-1 flex-1 bg-white mt-auto rounded-b-[16px]">
          <p className="font-satoshi text-[#A3A3A3] text-sm mt-2">by {farmer}</p>
          <p className="font-satoshi text-forest-deepest text-xl md:text-2xl tracking-tight mb-2">
            {name}
          </p>
          <div className="flex items-center gap-2 mb-4 mt-auto">
            <span className="font-satoshi font-black text-forest-deepest text-lg md:text-xl">
              ₹ {price}
            </span>
            {originalPrice && (
              <span className="font-satoshi font-bold text-[#A3A3A3] text-sm md:text-base line-through">
                ₹ {originalPrice}
              </span>
            )}
          </div>
          <button className="btn-pop bg-forest-deepest text-white font-manrope font-bold text-sm rounded-full py-2.5 flex items-center justify-center gap-2 w-full mt-auto">
            Pre-book Now
          </button>
        </div>
      </div>
    </Link>
  );
}
