import React from 'react';

const CtaFinalSection = () => {
  return (
    <section className="bg-white font-sans">
      <div className="container flex flex-col items-center justify-center text-center pt-[120px] pb-[100px]">
        {/*
          Placeholder for the "blue dot matrix icon/illustration".
          Created with a div and CSS to match the visual from the screenshot,
          adhering to the guideline of not writing custom SVG code.
        */}
        <div 
          className="mb-12 h-24 w-24 md:h-[200px] md:w-[200px]"
          style={{
            backgroundColor: '#0033ff', // --color-primary-blue
            boxShadow: '0 0 60px -10px rgba(0, 51, 255, 0.4)',
          }}
        />

        <h2 className="text-balance font-serif text-[clamp(2.4rem,2.8vw+1.2rem,3.8rem)] font-bold leading-tight text-black max-w-[800px] mx-auto">
          Give your AI the ability to search today
        </h2>
        
        <div className="mt-10 flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <a 
            href="https://cal.com/team/exa/exa-intro-chat"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto text-center bg-[#1A1A1A] text-white font-semibold text-lg px-10 py-4 rounded-md transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-[0_8px_32px_rgba(0,51,255,0.2)]"
          >
            Book a demo
          </a>
          <a
            href="https://dashboard.exa.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto text-center bg-white text-black font-semibold text-lg px-10 py-4 rounded-md border-2 border-black transition-colors duration-200 ease-in-out hover:bg-gray-100"
          >
            Try API for free
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaFinalSection;