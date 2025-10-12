import Image from "next/image";
import Link from "next/link";

type Feature = {
  imageUrl: string;
  imageAlt: string;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    imageUrl: "https://exa.ai/_next/image?url=%2Fimages%2Fhomepage-v3%2Fenterprise%2FZDR.png&w=1200&q=75",
    imageAlt: "Zero Data Retention illustration",
    title: "Zero Data Retention",
    description: "Ensure true privacy and compliance with customized ZDR. All queries and data can be automatically purged based on your requirements.",
  },
  {
    imageUrl: "https://exa.ai/_next/image?url=%2Fimages%2Fhomepage-v3%2Fenterprise%2FSOC2.png&w=1920&q=75",
    imageAlt: "SOC2 Certified badge",
    title: "SOC2 Certified",
    description: "Our security framework maintains the highest level of compliance with industry standards. Safe information processing and access control.",
  },
  {
    imageUrl: "https://exa.ai/_next/image?url=%2Fimages%2Fhomepage-v3%2Fenterprise%2FSSO.png&w=1200&q=75",
    imageAlt: "Single-Sign On diagram",
    title: "Single-Sign On",
    description: "A seamless, secure login experience for your entire team. Built-in team authentication and authorization management.",
  },
];

const FeatureCard = ({ feature }: { feature: Feature }) => (
  <div className="group flex h-full w-full max-w-[350px] flex-col items-center justify-start rounded-xl bg-white p-10 text-center shadow-[0_4px_24px_rgba(0,0,0,0.06)] transition-transform duration-300 hover:-translate-y-1">
    <div className="relative h-[120px] w-full">
      <Image
        src={feature.imageUrl}
        alt={feature.imageAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        style={{ objectFit: 'contain' }}
      />
    </div>
    <h5 className="mt-6 text-2xl font-semibold text-black">
      {feature.title}
    </h5>
    <p className="mt-3 mb-0 text-base leading-[1.6] text-[#666666]">
      {feature.description}
    </p>
  </div>
);

const EnterpriseSection = () => {
  return (
    <section className="bg-[#F7F7F7] py-[100px] px-4 md:px-10">
      <div className="container mx-auto flex max-w-7xl flex-col items-center">
        <h2 className="text-center text-[3.5rem] font-bold leading-none tracking-tight text-black">
          Enterprise-ready
        </h2>
        <p className="mt-4 max-w-[800px] text-center text-lg leading-[1.6] text-[#666666]">
          Exa gives you full autonomy with our own search index. Our high-volume search tiers include comprehensive DPAs, SLAs, and high-capacity rate limits.
        </p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
          <Link
            href="https://exa.ai/contact/sales"
            className="inline-block w-full rounded-md bg-black px-6 py-3 text-center font-medium text-white transition-colors hover:bg-gray-800 sm:w-auto"
          >
            Talk to an expert
          </Link>
          <Link
            href="https://dashboard.exa.ai/"
            className="inline-block w-full rounded-md border border-gray-300 bg-white px-6 py-3 text-center font-medium text-black transition-colors hover:bg-gray-100 sm:w-auto"
          >
            Try API for free
          </Link>
        </div>
        <div className="mt-16 grid w-full grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseSection;