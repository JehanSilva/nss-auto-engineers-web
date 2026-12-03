import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

const cards = [
  // The homepage grid shows the services that have a photo
  ...services
    .filter((s) => s.image)
    .map((s) => ({ href: `/services/${s.slug}`, title: s.name, desc: s.summary, image: s.image })),
  {
    href: "/spare-parts",
    title: "Spare Parts",
    desc: "Retail sales of genuine and OEM spare parts.",
    image: "https://res.cloudinary.com/dklcexfun/image/upload/v1770638279/parts-sales_ybhbhh.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-white">
      <div className="max-w-[1100px] mx-auto px-4">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete Care for Your Vehicle"
          subtitle="From routine servicing to engine overhauls, our mechanics handle hybrid, petrol and diesel vehicles."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cards.map((card, idx) => (
            <Reveal key={card.href} delay={(idx % 4) * 80} className="h-full">
              <ServiceCard {...card} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/services"
            className="inline-flex items-center justify-center px-6 py-2.5 border-2 border-accent text-accent font-semibold rounded-full hover:bg-accent hover:text-white transition-colors"
          >
            See all services
          </Link>
        </div>
      </div>
    </section>
  );
}
