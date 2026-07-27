"use client";
import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#F5F5F4] border-t border-black/5 pt-12 pb-28 md:pb-12">
      <div className="max-w-[1536px] mx-auto px-5 flex flex-col gap-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-manrope font-bold text-[#022C22] text-lg">
              Greenhouse
            </p>
            <p className="font-manrope text-[#71717A] text-sm leading-relaxed">
              Connecting discerning consumers with dedicated local farmers.
              Experience transparency in every bite.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-manrope font-bold text-forest-green text-sm">
              Marketplace
            </p>
            <ul className="flex flex-col gap-2 font-manrope text-[#71717A] text-sm">
              <li>
                <Link href="/fresh-picks" className="hover:text-forest-deep">
                  Fresh Picks
                </Link>
              </li>
              <li>
                <Link href="/farmers" className="hover:text-forest-deep">
                  Our Farmers
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-forest-deep">
                  Sustainability Report
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-manrope font-bold text-forest-green text-sm">
              Legal
            </p>
            <ul className="flex flex-col gap-2 font-manrope text-[#71717A] text-sm">
              <li>
                <Link href="#" className="hover:text-forest-deep">
                  Farmer Terms
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-forest-deep">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-forest-deep">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-manrope font-bold text-forest-green text-sm">
              Newsletter
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                form.reset();
                const input = form.querySelector("input");
                if (input) input.placeholder = "Thanks for subscribing!";
              }}
            >
              <input
                type="email"
                required
                placeholder="Your email"
                className="flex-1 bg-white rounded-lg px-3 py-2.5 text-xs font-manrope text-[#6B7280] outline-none border border-black/5"
              />
              <button
                type="submit"
                className="bg-forest-deep rounded-lg p-2.5 shrink-0 btn-pop"
                aria-label="Subscribe"
              >
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  ></path>
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-black/5 pt-8 text-center">
          <p className="font-manrope text-[#71717A] text-base">
            © 2024 The Digital Greenhouse. Cultivating a fresher future.
          </p>
        </div>
      </div>
    </footer>
  );
}
