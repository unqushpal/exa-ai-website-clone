"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const logos = [
  {
    name: "Cursor",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/svgs/cursor_monochrome-1.svg?",
    href: null,
    caseStudy: false,
  },
  {
    name: "Vercel",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-973393-Vercel_logo_black.webp?",
    href: null,
    caseStudy: false,
  },
  {
    name: "Notion",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-548193-notion.png?",
    href: "https://exa.ai/blog/notion-exa",
    caseStudy: true,
  },
  {
    name: "AWS",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-179718-aws.png?",
    href: null,
    caseStudy: false,
  },
  {
    name: "Databricks",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/svgs/databricks_monochrome-2.svg?",
    href: null,
    caseStudy: false,
  },
  {
    name: "Groq",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-939552-groq.jpg?",
    href: null,
    caseStudy: false,
  },
  {
    name: "DDB",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/svgs/ddb_monochrome-3.svg?",
    href: null,
    caseStudy: false,
  },
  {
    name: "Salesloft",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-095575-salesloft.png?",
    href: null,
    caseStudy: false,
  },
  {
    name: "WebFX",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-817550-webfx.png?",
    href: "https://exa.ai/blog/webfx-exa",
    caseStudy: true,
  },
  {
    name: "Flatfile",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-798981-flatfile.png?",
    href: "https://exa.ai/blog/flatfile-exa",
    caseStudy: true,
  },
  {
    name: "StackAI",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-061452-stackai.png?",
    href: "https://exa.ai/blog/stack-ai-exa",
    caseStudy: true,
  },
  {
    name: "Anara",
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-595534-anara.png?",
    href: "https://exa.ai/blog/anara-exa",
    caseStudy: true,
  },
];

const Logo = ({ logo }: { logo: (typeof logos)[number] }) => {
  const content = (
    <>
      <div className="flex h-full w-full items-center justify-center">
        <Image
          src={logo.src}
          alt={`${logo.name} logo`}
          width={150}
          height={40}
          className="h-auto max-h-[40px] w-auto object-contain filter grayscale brightness-100 transition-all duration-300 group-hover:grayscale-0"
        />
      </div>
      <div className="mt-2 flex h-5 items-center justify-center">
        {logo.caseStudy && (
          <span className="flex items-center gap-1 text-[13px] font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            case study
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </>
  );

  if (logo.href) {
    return (
      <a href={logo.href} target="_blank" rel="noopener noreferrer" className="group block">
        {content}
      </a>
    );
  }

  return <div className="group">{content}</div>;
};

const TrustedBy = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = sectionRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`bg-[#F9F9F9] px-10 py-20 transition-all duration-1000 ease-in-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 text-left text-[12px] font-semibold uppercase tracking-[0.1em] text-[#999999]">
          TRUSTED BY
        </h2>
        <div className="grid grid-cols-2 items-center justify-center gap-x-[48px] gap-y-[32px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {logos.map((logo) => (
            <Logo key={logo.name} logo={logo} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;