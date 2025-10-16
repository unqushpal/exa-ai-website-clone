"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, Grip, ArrowRight, ArrowUp } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white pb-24 pt-24 sm:pt-28 md:pt-32">
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/dot-pattern-1.png?"
          alt="Grid background"
          width={420}
          height={420}
          className="absolute -top-16 -left-40 opacity-20"
        />
        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/dot-pattern-1.png?"
          alt="Grid background"
          width={420}
          height={420}
          className="absolute -bottom-10 -right-32 opacity-20"
        />
      </div>

      <div className="relative z-10">
        <div className="container">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(360px,460px)] xl:gap-20">
            <div className="flex flex-col items-center gap-10 text-center lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-black/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gray-600">
                Built for modern AI teams
              </div>

              <div className="space-y-6">
                <h1 className="text-balance font-serif text-[clamp(2.75rem,4.5vw+1rem,4.75rem)] leading-[1.04] text-black">
                  Search built for AI
                </h1>
                <p className="mx-auto max-w-2xl text-pretty text-lg text-gray-600 lg:mx-0 lg:text-xl">
                  One API to connect your products to powerful web search. Retrieve, reason, and ship faster with data that stays fresh.
                </p>
              </div>

              <div className="flex w-full flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  href="https://dashboard.exa.ai/"
                  className="inline-flex w-full items-center justify-center rounded-xl bg-[#0a0d1c] px-7 py-[14px] text-base font-semibold text-white transition-transform duration-200 ease-in-out hover:translate-y-[-2px] sm:w-auto"
                >
                  Try API for free
                </Link>
                <Link
                  href="/websets"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-7 py-[14px] text-base font-semibold text-black transition-all duration-200 ease-in-out hover:translate-y-[-2px] hover:border-black/40 sm:w-auto"
                >
                  Try Websets
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <dl className="flex w-full flex-wrap items-center justify-center gap-x-8 gap-y-4 text-left text-sm text-gray-600 lg:justify-start">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#0033ff]" />
                  <div>
                    <dt className="font-semibold text-gray-900">2B+ pages indexed</dt>
                    <dd className="text-xs text-gray-500">Continuously refreshed corpus</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-[#5dbbff]" />
                  <div>
                    <dt className="font-semibold text-gray-900"><span className="font-mono">70ms</span> avg latency</dt>
                    <dd className="text-xs text-gray-500">Fast enough for agent loops</dd>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-black" />
                  <div>
                    <dt className="font-semibold text-gray-900">SOC2 &amp; ZDR compliant</dt>
                    <dd className="text-xs text-gray-500">Enterprise-ready from day one</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative isolate overflow-hidden rounded-[32px] border border-black/5 bg-white/90 p-6 shadow-[0_32px_80px_rgba(15,23,42,0.12)] backdrop-blur">
                <div className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-[#dde7ff] opacity-60 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 left-10 h-56 w-56 rounded-full bg-[#f3f6ff] opacity-70 blur-3xl" />

                <form className="relative flex flex-col gap-6">
                  <div className="relative flex items-center">
                    <Search className="pointer-events-none absolute left-6 h-5 w-5 text-gray-400" />
                    <input
                      className="w-full rounded-2xl border border-black/5 bg-white px-14 py-4 text-lg text-gray-900 shadow-sm outline-none ring-0 transition focus:border-[#0033ff]/70 focus:shadow-[0_14px_40px_rgba(0,51,255,0.13)]"
                      placeholder="Find anything..."
                    />
                    <button
                      type="button"
                      aria-label="Search"
                      className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0a0d1c] text-white transition duration-200 hover:bg-[#1f253f]"
                    >
                      <ArrowUp className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-gray-100/80 p-1.5">
                      <div className="group relative">
                        <div className="flex items-center gap-2 rounded-2xl border border-[#0033ff]/30 bg-[#0033ff]/10 px-3 py-1.5 text-sm font-medium text-[#0033ff] transition-colors">
                          <Search className="h-4 w-4" />
                          Search
                        </div>
                        <div className="pointer-events-none absolute bottom-full left-1/2 hidden w-72 -translate-x-1/2 translate-y-[-12px] rounded-xl bg-black/90 p-3 text-xs text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:block">
                          <div className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[8px] border-t-[8px] border-x-transparent border-t-black/90" />
                          Fast web search. Configure category, domain, date, and other filters in the API.
                        </div>
                      </div>
                      <div className="group relative">
                        <div className="flex items-center gap-2 rounded-2xl border border-transparent px-3 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:border-gray-300 hover:bg-white">
                          <Grip className="h-4 w-4" />
                          Websets
                          <span className="ml-1 rounded-full bg-green-100 px-2 py-0.5 text-[11px] font-semibold text-green-700">New</span>
                        </div>
                        <div className="pointer-events-none absolute bottom-full left-1/2 hidden w-72 -translate-x-1/2 translate-y-[-12px] rounded-xl bg-black/90 p-3 text-xs text-white opacity-0 shadow-lg backdrop-blur-sm transition-opacity duration-150 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:block">
                          <div className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-x-[8px] border-t-[8px] border-x-transparent border-t-black/90" />
                          High-compute web search, designed to handle complex queries and find thousands of results.
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 bg-white font-semibold text-gray-700">⌘</span>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-700">Power shortcuts</span>
                        <span>Stream results directly into your agent workflows</span>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
