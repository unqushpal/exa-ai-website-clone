"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

type BarData = {
  name: string;
  value: number;
  color: string;
};

type BenchmarkCategory = {
  name: string;
  results: BarData[];
};

const agenticSearchData = {
  title: "Agentic Search",
  description: "Evaluated by grading the output of an LLM given access to the search engine as a tool",
  benchmarks: [
    {
      name: "Frames",
      results: [
        { name: "Exa", value: 80, color: "bg-[#0066FF]" },
        { name: "Exa Fast", value: 70, color: "bg-[#00CCFF]" },
        { name: "Brave", value: 64, color: "bg-[#CCCCCC]" },
        { name: "Google\n(SERP)", value: 67, color: "bg-[#999999]" },
      ],
    },
    {
      name: "MuSiQue",
      results: [
        { name: "Exa", value: 40, color: "bg-[#0066FF]" },
        { name: "Exa Fast", value: 36, color: "bg-[#00CCFF]" },
        { name: "Brave", value: 38, color: "bg-[#CCCCCC]" },
        { name: "Google\n(SERP)", value: 38, color: "bg-[#999999]" },
      ],
    },
    {
      name: "SimpleQA",
      results: [
        { name: "Exa", value: 94, color: "bg-[#0066FF]" },
        { name: "Exa Fast", value: 80, color: "bg-[#00CCFF]" },
        { name: "Brave", value: 78, color: "bg-[#CCCCCC]" },
        { name: "Google\n(SERP)", value: 39, color: "bg-[#999999]" },
      ],
    },
  ],
};

const methodologyLinks = [
    {
        name: "Frames ↗",
        url: "https://arxiv.org/abs/2409.12941",
        description: "A dataset released by Google designed to test Retrieval-Augmented Generation (RAG) applications on factuality, retrieval accuracy, and reasoning",
    },
    {
        name: "MuSiQue ↗",
        url: "https://arxiv.org/pdf/2108.00573",
        description: "Multi-hop Questions via Single-hop Question Composition, TACL 2022",
    },
    {
        name: "SimpleQA ↗",
        url: "https://openai.com/index/introducing-simpleqa/",
        description: "A factuality benchmark released by OpenAI that measures the ability for language models to answer short, fact-seeking questions.",
    }
]

const models = ["→ GPT-5-MINI", "DEFAULT", "CLAUDE-4-SONNET"];

const BenchmarksSection = () => {
  const [activeTab, setActiveTab] = useState("Agentic Search");
  const [activeModel, setActiveModel] = useState("DEFAULT");

  const tabs = ["Agentic Search", "Search", "Latency"];

  return (
    <section className="bg-white py-[100px] font-sans text-black">
      <div className="container">
        <h2 className="text-balance font-serif text-[clamp(2.5rem,2.9vw+1.2rem,3.75rem)] font-bold leading-tight max-w-3xl">
          Frontier search powered by our AI research lab
        </h2>
        <p className="mt-4 text-lg text-[#666666] max-w-2xl">
          Exa's search engine is developed in-house, allowing for full controllability.
        </p>

        <div className="mt-12 flex flex-col lg:flex-row lg:gap-16">
          {/* Left Column: Tabs and Chart */}
          <div className="w-full lg:w-2/3">
            <div className="border-b border-gray-200">
              <div className="flex space-x-1">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "py-2 px-4 text-sm font-medium rounded-t-md transition-colors",
                      activeTab === tab
                        ? "bg-gray-100 text-black"
                        : "text-gray-500 hover:bg-gray-50"
                    )}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div key={activeTab} className="mt-8 animate-in fade-in duration-500">
                {activeTab === 'Agentic Search' ? (
                    <>
                        <h3 className="text-2xl font-semibold text-black">{agenticSearchData.title}</h3>
                        <p className="mt-2 text-gray-600">{agenticSearchData.description}</p>
                        
                        <div className="mt-8 flex">
                           {/* Y-Axis */}
                            <div className="flex flex-col-reverse justify-between h-[300px] text-xs text-gray-500 pr-4">
                                {Array.from({ length: 11 }, (_, i) => (<span key={i}>{i * 10}%</span>))}
                            </div>
                            
                            {/* Chart Area */}
                            <div className="flex-1 grid grid-cols-3 gap-x-8 border-l border-b border-gray-200 pl-6">
                                {agenticSearchData.benchmarks.map((category: BenchmarkCategory) => (
                                    <div key={category.name} className="flex flex-col items-center">
                                       <div className="flex items-end justify-around w-full h-[300px] gap-1 px-1">
                                            {category.results.map((bar: BarData) => (
                                                <div key={bar.name} style={{ height: `${bar.value}%` }} className={cn("relative w-full rounded-t-sm", bar.color)}>
                                                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-xs font-semibold text-gray-800">
                                                        {bar.value}%
                                                    </span>
                                                </div>
                                            ))}
                                       </div>
                                       <div className="grid grid-cols-4 w-full mt-2 gap-1 text-[10px] text-center text-gray-500 whitespace-pre-line leading-tight">
                                            {category.results.map((bar: BarData) => (
                                                <span key={bar.name}>{bar.name}</span>
                                            ))}
                                       </div>
                                       <p className="mt-3 text-sm font-semibold text-gray-800">{category.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-[400px] text-gray-400">
                        Data for {activeTab} is not available.
                    </div>
                )}
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="w-full lg:w-1/3 mt-12 lg:mt-0 space-y-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500">Model</h5>
                <Info className="h-4 w-4 text-gray-400 cursor-help" />
              </div>
              <div className="space-y-2">
                {models.map((model) => (
                  <button
                    key={model}
                    onClick={() => setActiveModel(model)}
                    className={cn(
                      "block text-sm transition-colors w-full text-left",
                      activeModel === model
                        ? "font-semibold text-black"
                        : "text-gray-500 hover:text-black"
                    )}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-gray-500 border-b border-gray-200 pb-2 mb-4">Methodology</h5>
              <p className="text-sm text-gray-600 leading-relaxed">
                We ran a standardized, minimal agent harness with access to Exa, Exa Fast, Brave, and Google as a tool. All search APIs use the default parameters, and models can call the search API up to 5 times in sequence before outputting an answer.
              </p>
            </div>
            
            <div className="space-y-6">
                {methodologyLinks.map((link) => (
                    <div key={link.name}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-black hover:underline">
                            {link.name}
                        </a>
                        <p className="mt-1 text-sm text-gray-600 leading-relaxed">{link.description}</p>
                    </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenchmarksSection;