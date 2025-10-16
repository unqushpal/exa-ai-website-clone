"use client";

import React from 'react';
import { FileText, DollarSign, ShoppingCart, Code, Github, BookText } from 'lucide-react';

const scrollAnimationCSS = `
  @keyframes scroll-x {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  @keyframes scroll-x-reverse {
    from { transform: translateX(-50%); }
    to { transform: translateX(0); }
  }
`;

type PillData = {
  icon: React.ElementType;
  text: string;
};

const Pill = ({ icon: Icon, text }: PillData) => (
  <div className="flex-shrink-0 flex items-center gap-2 bg-white border border-gray-200 px-5 py-2.5 rounded-[20px] text-black whitespace-nowrap mx-2 shadow-sm">
    <Icon className="w-4 h-4 text-gray-500" />
    <span className="font-medium text-sm">{text}</span>
  </div>
);

const PillCarousel = ({ pills, duration, reverse = false }: { pills: PillData[], duration: string, reverse?: boolean }) => {
  const animationName = reverse ? 'scroll-x-reverse' : 'scroll-x';
  return (
    <div className="flex" style={{ animation: `${animationName} ${duration} linear infinite` }}>
      {pills.map((pill, index) => <Pill key={`${pill.text}-${index}`} icon={pill.icon} text={pill.text} />)}
      {pills.map((pill, index) => <Pill key={`${pill.text}-${index}-clone`} icon={pill.icon} text={pill.text} />)}
    </div>
  );
};

export default function FiltersSection() {
  const filterItems = [
    { name: 'Category', active: true },
    { name: 'Location', active: false },
    { name: 'Domain', active: false },
    { name: 'Phrase', active: false },
    { name: 'Published date', active: false },
  ];

  const topRowPills: PillData[] = [
    { icon: FileText, text: 'Legal papers' },
    { icon: DollarSign, text: 'Financial data' },
    { icon: ShoppingCart, text: 'Shopping data' },
    { icon: Code, text: 'Coding docs' },
  ];

  const bottomRowPills: PillData[] = [
    { icon: FileText, text: 'Legal papers' },
    { icon: Github, text: 'Github repos' },
    { icon: BookText, text: 'Blog posts' },
    { icon: Code, text: 'Coding docs' },
  ];

  return (
    <>
      <style>{scrollAnimationCSS}</style>
      <section className="bg-white py-[100px] font-sans">
        <div className="container flex flex-col items-center">
          <h2 className="text-balance font-serif text-[clamp(2.4rem,2.6vw+1.2rem,3.5rem)] font-bold leading-tight text-center text-black">Filters to search over your own subset of the web</h2>
          <p className="mt-4 text-lg text-medium-gray text-center max-w-[700px]">Easily filter by domain, location, semantic category, and more. Tailored search for your exact AI workflow.</p>
          
          <div className="mt-16 w-full flex flex-col md:flex-row gap-8">
            <aside className="w-full md:w-[30%] lg:w-1/4  md:pr-8">
              <h3 className="text-sm font-bold text-black mb-3 px-3">Filters</h3>
              <ul className="space-y-1">
                {filterItems.map(item => (
                  <li key={item.name}
                    className={`px-3 py-2 rounded-md font-medium text-base cursor-pointer transition-colors ${
                      item.active
                        ? 'bg-[#F4F4F1] text-black'
                        : 'text-medium-gray hover:bg-gray-100/50'
                    }`}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </aside>
            
            <div className="w-full md:w-[70%] lg:w-3/4 relative overflow-hidden rounded-2xl bg-[#F4F4F1] p-6 md:p-10">
              <div aria-hidden="true" className="absolute inset-0 z-0">
                <div className="absolute -top-1/4 -left-1/4 w-96 h-96 bg-green-200/40 rounded-full blur-3xl opacity-50"></div>
                <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl opacity-50"></div>
              </div>
              
              <div className="relative z-10 space-y-4">
                <PillCarousel pills={[...topRowPills, ...topRowPills.slice(0, 2)]} duration="15s" />
                <PillCarousel pills={[...bottomRowPills, ...bottomRowPills.slice(0, 2)]} duration="20s" reverse={true} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}