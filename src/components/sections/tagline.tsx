"use client";

import { useState, useEffect } from "react";

const phrases = [
  "a search engine",
  "an in-house vector DB",
  "semantic retrieval",
  "a hyper-growth company",
];

// Find the longest phrase to prevent layout shift during the animation
const longestPhrase = phrases.reduce((a, b) => (a.length > b.length ? a : b));

const TaglineSection = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [animationState, setAnimationState] = useState<"visible" | "striking" | "changing">("visible");

  useEffect(() => {
    // Trigger staggered fade-in on mount
    const timer = setTimeout(() => setIsMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    let visibilityTimer: NodeJS.Timeout;
    let strikeTimer: NodeJS.Timeout;
    let changeTimer: NodeJS.Timeout;

    // State machine for the phrase animation cycle
    if (animationState === "visible") {
      visibilityTimer = setTimeout(() => {
        setAnimationState("striking");
      }, 1800); // How long the text is visible before the strikethrough starts
    } else if (animationState === "striking") {
      strikeTimer = setTimeout(() => {
        setAnimationState("changing");
      }, 400); // How long the strikethrough is visible
    } else if (animationState === "changing") {
      changeTimer = setTimeout(() => {
        setPhraseIndex(prevIndex => (prevIndex + 1) % phrases.length);
        setAnimationState("visible");
      }, 300); // Duration of the fade out/in transition
    }

    return () => {
      clearTimeout(visibilityTimer);
      clearTimeout(strikeTimer);
      clearTimeout(changeTimer);
    };
  }, [isMounted, animationState]);

  const currentPhrase = phrases[phraseIndex];
  
  const textColorClass = animationState === 'visible' ? 'text-white' : 'text-neutral-400';
  const strikeTransformClass = animationState === 'visible' ? 'scale-x-0' : 'scale-x-100';
  const opacityClass = animationState === 'changing' ? 'opacity-0' : 'opacity-100';

  return (
    <section className="bg-gradient-to-b from-[#0033ff] to-[#001aff] py-20 md:py-[120px] text-white overflow-hidden font-sans">
      <div className="container">
        <h2 className="text-balance text-center font-serif text-[clamp(2.5rem,3vw+1.2rem,4rem)] font-semibold leading-[1.15]">
          <span 
            className={`block transition-opacity duration-500 ease-out ${isMounted ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: '0.2s' }}
          >
            We built{" "}
            <span className="relative inline-grid align-middle">
              {/* Sizer element to prevent layout shift */}
              <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
                {longestPhrase}
              </span>
              
              {/* Animated text content */}
              <span
                key={phraseIndex}
                className={`col-start-1 row-start-1 flex items-center justify-center transition-opacity duration-300 ${opacityClass}`}
              >
                <span className={`relative whitespace-nowrap transition-colors duration-300 ${textColorClass}`}>
                  {currentPhrase}
                  <span
                    className={`absolute left-0 top-1/2 -translate-y-1/2 h-[2px] md:h-[3px] bg-current origin-left transition-transform duration-300 ease-in-out ${strikeTransformClass}`}
                  />
                </span>
              </span>
            </span>
          </span>
          <span
            className={`block transition-opacity duration-500 ease-out ${isMounted ? "opacity-100" : "opacity-0"}`}
            style={{ transitionDelay: '0.4s' }}
          >
            from scratch for the AI world
          </span>
        </h2>
      </div>
    </section>
  );
};

export default TaglineSection;