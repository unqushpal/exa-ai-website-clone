import React from 'react';
import Image from 'next/image';
import { ArrowRight, Paperclip, MessageSquareText, FlaskConical, Grid3x3 } from 'lucide-react';

const searchResults = [
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-13.webp?",
    alt: "Home | Blue Origin favicon",
    title: "Home | Blue Origin",
    domain: "blueorigin.com",
    time: "1 day ago"
  },
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-14.webp?",
    alt: "Axiom Space — World's First Commercial Space Station favicon",
    title: "Axiom Space — World's First Commercial Space Station",
    domain: "axiomspace.com",
    time: "27 days ago"
  },
  {
    favicon: "https://www.google.com/s2/favicons?domain=ulalaunch.com&sz=32",
    alt: "ULA | United Launch Alliance favicon",
    title: "ULA | United Launch Alliance",
    domain: "ulalaunch.com",
    time: "About 1 year ago"
  },
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-16.webp?",
    alt: "SpaceX favicon",
    title: "SpaceX",
    domain: "spacex.com",
    time: "1 week ago"
  },
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-17.webp?",
    alt: "Virgin Galactic | The Spaceline For Earth | Virgin favicon",
    title: "Virgin Galactic | The Spaceline For Earth | Virgin",
    domain: "virgin.com/virgin-companies/virgin-galactic",
    time: "About 1 year ago"
  },
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-18.webp?",
    alt: "Astra | Improve Life On Earth From Space® favicon",
    title: "Astra | Improve Life On Earth From Space®",
    domain: "astra.com",
    time: "3 months ago"
  },
  {
    favicon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/favicons-19.webp?",
    alt: "Leading Aerospace and Defense favicon",
    title: "Leading Aerospace and Defense",
    domain: "lockheedmartin.com/en-us/index.html",
    time: "About 1 month ago"
  },
];

const featureCards = [
  {
    title: "Crawl",
    description: "Retrieve all pages on a site and get their contents",
    href: "https://dashboard.exa.ai/playground/get-contents?filters=%7B%22ids%22%3A%5B%22tesla.com%22%5D%2C%22text%22%3A%22true%22%7D",
    Icon: Paperclip,
    gradient: "from-blue-700/80 to-blue-500/80",
    bgDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-582837-Crawl-bg.png?",
    bgMobile: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-356297-Crawl-bg.png?",
    contentDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-269771-crawl-content.png?",
    contentMobile: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-025576-crawl-content-mobile.png?",
  },
  {
    title: "Answer",
    description: "Summary of your web results in natural language",
    href: "https://dashboard.exa.ai/playground/answer?q=What%20makes%20some%20LLMs%20so%20much%20better%20than%20others?%3F&filters=%7B%22stream%22%3Atrue%7D",
    Icon: MessageSquareText,
    gradient: "from-blue-600/80 to-cyan-400/80",
    bgDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-108039-Answer-bg.png?",
    bgMobile: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-164482-Answer-bg.png?",
    contentDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-692030-answer-content.png?",
    contentMobile: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-034667-answer-content-mobile.png?",
  },
  {
    title: "Research",
    description: "Get in-depth research with structured output",
    href: "https://dashboard.exa.ai/playground/research?filters=%7B%22instructions%22%3A%22Summarize%20the%20impact%20of%20CRISPR%20on%20gene%20therapy%22%2C%22model%22%3A%22exa-research%22%2C%22inferSchema%22%3Atrue%7D",
    Icon: FlaskConical,
    gradient: "from-indigo-600/80 to-purple-500/80",
    bgDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-682807-Research-bg.png?",
    bgMobile: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-559861-Research-bg.png?",
    contentDesktop: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-353564-research-content.png?",
  },
  {
    title: "Websets",
    description: "Our most powerful search built to handle complex queries and find thousands of results.",
    href: "https://websets.exa.ai/websets",
    Icon: Grid3x3,
    gradient: "from-purple-600/80 to-orange-400/80",
  },
];

export default function ApiShowcase() {
  return (
    <section className="bg-[#F8F8F8] relative overflow-hidden py-24 sm:py-[100px]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 max-w-7xl relative">

        <Image
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-296492-api-graphic-new.png?"
          alt="API Graphic"
          width={800}
          height={685}
          className="absolute -top-32 -right-[300px] w-[800px] h-auto opacity-50 md:opacity-100 z-0"
        />

        <div className="relative z-10 max-w-2xl">
          <h1 className="text-black font-bold text-[56px] leading-[1.1] -tracking-[0.03em]">
            One API for all web data
          </h1>
          <p className="mt-4 text-[#666666] text-xl leading-7 max-w-md">
            A full suite of functionality across 5 endpoints.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="https://dashboard.exa.ai/playground/search?q=blog%20post%20about%20AI" className="inline-flex items-center justify-center px-6 py-3 bg-black text-white font-medium rounded-lg text-base transition-colors hover:bg-gray-800">
              Try API for free
            </a>
            <a href="https://docs.exa.ai/reference/getting-started" className="inline-flex items-center justify-center px-6 py-3 bg-white text-black font-medium rounded-lg text-base border border-gray-300 transition-colors hover:bg-gray-100">
              API documentation <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <a href="https://dashboard.exa.ai/playground/search?q=blog%20post%20about%20AI" className="relative group p-8 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/80 to-blue-300/80 md:col-span-2 transition-transform duration-300 ease-in-out hover:-translate-y-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Image src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-357179-search.png?" alt="Search Icon" width={24} height={24} />
              </div>
              <h3 className="text-3xl font-semibold text-white">Search</h3>
            </div>
            <p className="text-white/80 mb-6 max-w-md">Search for a list of results and their contents.</p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#1e1e1e] rounded-lg p-4 font-mono text-sm text-white/80">
                <span className="text-orange-400">exa.search_and_contents</span>
                <span className="text-gray-400">(</span><br/>
                <span className="text-green-400 ml-4">"space companies based in the US"</span><br/>
                <span className="text-gray-400">)</span>
              </div>
              <div className="bg-white/80 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex flex-col gap-3">
                  {searchResults.map((result, index) => (
                    <div key={index} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <Image src={result.favicon} alt={result.alt} width={16} height={16} className="rounded-sm" />
                        <p className="font-medium text-sm text-black truncate">{result.title}</p>
                      </div>
                      <div className="text-xs text-gray-600 flex items-center gap-2 ml-[24px]">
                        <span className="truncate max-w-[150px]">{result.domain}</span>
                        <span>|</span>
                        <span>{result.time}</span>
                        <span className="text-blue-600 font-medium cursor-pointer hover:underline">Find similar</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </a>

          {featureCards.map((card) => (
            <a key={card.title} href={card.href} className="relative group p-8 rounded-2xl overflow-hidden flex flex-col justify-end min-h-[400px] transition-transform duration-300 ease-in-out hover:-translate-y-1">
              {card.bgDesktop && <Image src={card.bgDesktop} alt="" layout="fill" className="hidden md:block absolute inset-0 w-full h-full object-cover" />}
              {card.bgMobile && <Image src={card.bgMobile} alt="" layout="fill" className="block md:hidden absolute inset-0 w-full h-full object-cover" />}
              
              <div className={`absolute inset-0 bg-gradient-to-t ${card.gradient}`}></div>
              
              {card.contentDesktop && (
                <Image 
                  src={card.contentDesktop} 
                  alt={`${card.title} content`} 
                  width={400} 
                  height={250} 
                  className="absolute bottom-0 left-0 w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 hidden md:block" 
                />
              )}
              {card.contentMobile && (
                <Image 
                  src={card.contentMobile} 
                  alt={`${card.title} content`} 
                  width={350} 
                  height={218} 
                  className="absolute bottom-0 left-0 w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105 block md:hidden" 
                />
              )}
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4 backdrop-blur-sm">
                  <card.Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-3xl font-semibold text-white">{card.title}</h3>
                <p className="text-white/80 mt-2">{card.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}