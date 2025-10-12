"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Grip, ArrowRight, ArrowUp } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative w-full bg-white pt-20 sm:pt-24 md:pt-32 pb-20 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/dot-pattern-1.png?"
          alt="Grid background"
          width={380}
          height={380}
          className="absolute -top-10 -left-20 opacity-20"
        />
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/dot-pattern-1.png?"
          alt="Grid background"
          width={380}
          height={380}
          className="absolute -top-10 -right-20 opacity-20"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6">
        <h1 className="font-bold text-black leading-[1.1] tracking-tight text-[40px] md:text-[56px] lg:text-[72px]">
          Search built for AI
        </h1>
        <p className="mt-6 max-w-sm md:max-w-xl lg:max-w-2xl text-center text-lg md:text-xl lg:text-2xl text-[#666666]">
          One API to connect your products to powerful web search
        </p>

        <div className="mt-8 mb-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="https://dashboard.exa.ai/"
            className="inline-block bg-[#1A1A1A] text-white font-semibold py-[14px] px-[32px] rounded-lg text-base transition-transform hover:scale-105 duration-200 ease-in-out"
          >
            Try API for free
          </Link>
          <Link
            href="/websets"
            className="group inline-flex items-center gap-2 bg-transparent text-black border border-black font-semibold py-[14px] px-[32px] rounded-lg text-base transition-transform hover:scale-105 duration-200 ease-in-out"
          >
            Try Websets
            <ArrowRight className="w-5 h-5 hidden md:inline-block transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="w-full max-w-2xl mx-auto mt-6">
          <form className="w-full">
            <div className="relative bg-white shadow-md rounded-[12px] border border-gray-100">
              <div className="relative flex items-center">
                <Search className="absolute left-6 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  className="w-full flex-1 pl-14 pr-6 py-4 text-lg bg-white border-none outline-none placeholder-gray-400 text-black caret-black rounded-t-xl focus:ring-0"
                  placeholder="Find anything..."
                />
              </div>
              <div className="flex justify-between items-center px-2 pb-2">
                <div className="flex text-sm font-medium bg-gray-100 rounded-lg p-0.5">
                  <div className="relative group">
                    <div className="px-3 py-1 rounded-md flex flex-row items-center gap-2 border bg-blue-50 text-blue-600 border-blue-200 cursor-pointer">
                      <Search className="w-4 h-4" />
                      <span>Search</span>
                    </div>
                    <div className="hidden md:block opacity-0 pointer-events-none group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 bg-black/90 text-white text-sm rounded-lg shadow-lg p-3 z-20 backdrop-blur-sm transition-opacity duration-150 delay-300">
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-[8px] border-x-transparent border-t-[8px] border-t-black/90"></div>
                      <p className="font-bold mb-1">Search</p>
                      <p className="text-gray-300 text-xs">Fast web search. Configure category, domain, date, and other filters in the API.</p>
                    </div>
                  </div>
                  <div className="relative group">
                    <div className="px-2 py-1 pr-1.5 rounded-md flex flex-row items-center gap-2 border border-transparent text-gray-600 hover:text-gray-900 cursor-pointer">
                      <Grip className="w-4 h-4" />
                      <span>Websets</span>
                      <span className="ml-1 bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded-full">New</span>
                    </div>
                    <div className="hidden md:block opacity-0 pointer-events-none group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 bg-black/90 text-white text-sm rounded-lg shadow-lg p-3 z-20 backdrop-blur-sm transition-opacity duration-150 delay-300">
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-[8px] border-x-transparent border-t-[8px] border-t-black/90"></div>
                      <p className="font-bold mb-1">Websets</p>
                      <p className="text-gray-300 text-xs">High-compute web search, designed to handle complex queries and find 1000s of results.</p>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label="Search"
                  className="flex items-center justify-center w-8 h-8 rounded-lg bg-black hover:bg-gray-800 transition-colors"
                >
                  <ArrowUp className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;