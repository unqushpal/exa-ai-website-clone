"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { type CarouselApi } from "@/components/ui/carousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Testimonial {
  companyLogo: string;
  quote: string;
  authorAvatar: string;
  authorName: string;
  authorTitle: string;
  companyName: string;
}

const testimonials: Testimonial[] = [
  {
    companyLogo: "https://exa.ai/images/testimonial/openrouter.png",
    quote: "OpenRouter has a laser focus on bringing a great developer experience to all language models, and Exa is the best way we've found for grounding AI in the real world in a model-agnostic way.",
    authorAvatar: "https://exa.ai/images/testimonial/alex_atallah.webp",
    authorName: "Alex Atallah",
    authorTitle: "CEO, OpenRouter",
    companyName: "OpenRouter",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/notion.png",
    quote: "Exa's powerful search capabilities have been instrumental in delivering the high-quality, relevant web content our users need while maintaining our commitment to privacy and user control.",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/icons/sarahsachs-1.jpeg?",
    authorName: "Sarah Sachs",
    authorTitle: "AI Engineering Lead, Notion",
    companyName: "Notion",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/Vercel_logo_black.webp",
    quote: "This is so powerful. Exa is like Perplexity-as-a-service. The infrastructure to ground your AI products on real world data and facts.",
    authorAvatar: "https://exa.ai/images/testimonial/guillermo_rauch.webp",
    authorName: "Guillermo Rauch",
    authorTitle: "CEO, Vercel",
    companyName: "Vercel",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/anara.png",
    quote: "Exa's strong coverage and flexible API have been a key differentiator for us. Scientists trust our product further when the relevant papers they expect to see are available to them in the right workflows. The ability to customize search based on the use case easily, is important.",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/icons/Naveed_Janmohamed-2.jpeg?",
    authorName: "Naveed Janmohamed",
    authorTitle: "CEO, Anara",
    companyName: "Anara",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/flatfile.png",
    quote: "When we saw companies show up in Exa that we hadn't found anywhere else, we knew it was our best option. It delivers, for a few dollars, what we'd been spending hundreds of thousands to assemble.",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/icons/david-boskovic-3.jpeg?",
    authorName: "David Boskovic",
    authorTitle: "CEO, Flatfile",
    companyName: "Flatfile",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/webfx.png",
    quote: "We use Exa for essentially all parts of our research—gathering sources, documenting, creating notes, and building briefs.",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/icons/chris-varner-4.png?",
    authorName: "Christopher Varner",
    authorTitle: "Head of Results Innovation",
    companyName: "WebFX",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/stackai.png",
    quote: "StackAI and Exa are the dream team…Exa is amazing at web search! We're proud to use Exa on our platform and to show our customers how web search can power AI agent workflows.",
    authorAvatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/icons/Bernard-Aceituno-5.jpeg?",
    authorName: "Bernard Aceituno",
    authorTitle: "Co-founder and President, StackAI",
    companyName: "StackAI",
  },
  {
    companyLogo: "https://exa.ai/images/testimonial/databricks.webp",
    quote: "Models are only as good as the data they're trained on, and Exa's search allowed us to get high quality data we couldn't find any other way.",
    authorAvatar: "https://exa.ai/images/testimonial/frankle.webp",
    authorName: "Jonathan Frankle",
    authorTitle: "Chief AI scientist, Databricks",
    companyName: "Databricks",
  },
];

const Testimonials = () => {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  const scrollPrev = React.useCallback(() => {
    api?.scrollPrev();
  }, [api]);

  const scrollNext = React.useCallback(() => {
    api?.scrollNext();
  }, [api]);

  const scrollTo = React.useCallback((index: number) => {
    api?.scrollTo(index);
  }, [api]);

  return (
    <section className="w-full bg-[#FDFCF9] py-[100px] overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div className="mb-8 md:mb-0">
            <h2 className="text-balance font-serif text-[clamp(2.5rem,2.7vw+1.2rem,3.75rem)] font-bold leading-tight text-black">
              Trusted by world-class teams
            </h2>
            <Link
              href="/customers"
              className="text-base text-[#0066FF] mt-3 inline-block group"
            >
              See customer stories{" "}
              <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              {Array.from({ length: count }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                >
                  <div
                    className={`h-[6px] w-[6px] rounded-full transition-colors ${
                      current === index ? "bg-gray-600" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={scrollPrev}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-transparent text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700 disabled:opacity-50"
                disabled={!api?.canScrollPrev()}
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={scrollNext}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-transparent text-gray-500 transition-colors hover:border-gray-400 hover:text-gray-700 disabled:opacity-50"
                disabled={!api?.canScrollNext()}
                aria-label="Next slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
        <Carousel
          setApi={setApi}
          opts={{ align: "start", loop: false }}
          className="w-full"
        >
          <CarouselContent className="-ml-8">
            {testimonials.map((testimonial, index) => (
              <CarouselItem
                key={index}
                className="pl-8 basis-full md:basis-1/2 lg:basis-[calc(100%/3)]"
              >
                <div className="h-full flex flex-col p-10 bg-white rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.08)]">
                  <Image
                    src={testimonial.companyLogo}
                    alt={`${testimonial.companyName} logo`}
                    width={160}
                    height={40}
                    className="h-10 w-auto object-contain object-left grayscale"
                  />
                  <div className="relative my-6 flex-grow">
                    <span className="absolute -top-3 -left-3 text-7xl font-bold text-gray-100/80 select-none">
                      “
                    </span>
                    <blockquote className="relative text-lg text-[#1A1A1A] leading-[1.6]">
                      {testimonial.quote}
                    </blockquote>
                  </div>
                  <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-100">
                    <Image
                      src={testimonial.authorAvatar}
                      alt={testimonial.authorName}
                      width={60}
                      height={60}
                      className="w-[60px] h-[60px] rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-base text-black">
                        {testimonial.authorName}
                      </p>
                      <p className="text-sm text-[#666666]">
                        {testimonial.authorTitle}
                      </p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;