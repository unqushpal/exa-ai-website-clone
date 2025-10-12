'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type IndustryCardData = {
  title: string;
  logoUrl?: string;
  logoText?: string;
  useCase: string;
  bgImageUrl: string;
  interfaceImageUrl: string;
};

const industryData: IndustryCardData[] = [
  {
    title: 'Coding Agents',
    logoUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/svgs/cursor_monochrome-1.svg?',
    useCase: 'Cursor references repos and docs to output the most accurate code',
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/cursor2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/cursor.png',
  },
  {
    title: 'Finance',
    logoText: '*Firm with 100B+ in assets',
    useCase: 'Uses historical web data to train in-house market prediction models',
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/finance2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/finance.png',
  },
  {
    title: 'Recruiting',
    logoUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-798981-flatfile.png?',
    useCase: 'Flatfile uses Exa to find the most relevant, up-to-date candidate profiles',
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/recruiting2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/recruiting.png',
  },
  {
    title: 'Productivity',
    logoUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/images/next-548193-notion.png?',
    useCase: "Notion's Research Mode uses Exa to access the web entirely within the app",
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/notion2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/notion.png',
  },
  {
    title: 'Consulting',
    logoText: '*Big 3 consulting firm',
    useCase: 'Gets highlights from thousands of webpages and PDFs',
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/consulting2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/consulting.png',
  },
  {
    title: 'Marketing',
    logoUrl: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/ea28facb-45b9-4f19-adbf-ecf3d1c3b2d6-exa-ai/assets/svgs/ddb_monochrome-3.svg?',
    useCase: 'Finds posts and current trends to generate novel marketing campaigns',
    bgImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/marketing2.png',
    interfaceImageUrl: 'https://exa.ai/images/homepage-v3/industries-v2/marketing.png',
  },
];

const IndustryCard = ({ item }: { item: IndustryCardData }) => (
  <div className="relative w-full h-[500px] rounded-2xl overflow-hidden text-white">
    <Image
      src={item.bgImageUrl}
      alt={`${item.title} background`}
      fill
      className="object-cover"
      unoptimized
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

    <div className="absolute top-8 left-8">
      {item.logoUrl ? (
        <Image
          src={item.logoUrl}
          alt={`${item.title} logo`}
          width={180}
          height={80}
          className="h-[80px] w-auto object-contain object-left"
          unoptimized
        />
      ) : (
        <p className="text-xl font-medium h-[80px] flex items-center">{item.logoText}</p>
      )}
    </div>

    <div className="absolute bottom-20 right-8  w-2/3">
      <Image
        src={item.interfaceImageUrl}
        alt={`${item.title} interface mockup`}
        width={500}
        height={300}
        className="object-contain rounded-lg shadow-2xl"
        unoptimized
      />
    </div>

    <div className="absolute bottom-0 left-0 right-0 p-8">
      <p className="text-base font-medium max-w-xs">{item.useCase}</p>
    </div>
  </div>
);

export default function IndustryCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    api.on('select', onSelect);
    
    return () => {
      api.off('select', onSelect);
    };

  }, [api]);

  const handleDotClick = (index: number) => {
    api?.scrollTo(index);
  };

  return (
    <section className="bg-[#F8F8F8] py-[100px]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-black tracking-[-0.01em]">Data for every industry</h2>
          <p className="text-lg text-[#666666] mt-4 max-w-xl mx-auto">
            Regardless of your industry, get the most relevant type of data for you
          </p>
        </div>

        <div className="relative">
          <Carousel
            setApi={setApi}
            plugins={[plugin.current]}
            opts={{ align: 'center', loop: true }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {industryData.map((item, index) => (
                <CarouselItem key={index} className="pl-4 basis-full md:basis-[600px] lg:basis-[800px]">
                  <IndustryCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute -left-6 lg:-left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md border-none hover:bg-gray-100 text-black hidden md:flex">
              <ChevronLeft className="h-6 w-6" />
            </CarouselPrevious>
            <CarouselNext className="absolute -right-6 lg:-right-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-md border-none hover:bg-gray-100 text-black hidden md:flex">
              <ChevronRight className="h-6 w-6" />
            </CarouselNext>
          </Carousel>
        </div>
        
        <div className="flex justify-center items-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                current === index ? 'bg-black' : 'bg-gray-300'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}