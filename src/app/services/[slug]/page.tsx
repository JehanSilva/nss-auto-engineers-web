import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, ChevronRight, Clock, MapPin, Phone } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { contact } from "@/data/contact";
import { findCatalogCategory } from "@/data/partCatalogCategories";
import { findService, services } from "@/data/services";

const BASE_URL = "https://www.nssauto.lk";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = findService((await params).slug);
  if (!service) return {};
  const title = `${service.heading} in Ja-Ela | NSS Auto Engineers`;
  const description = `${service.summary} Visit NSS Auto Engineers in Ja-Ela, call ${contact.phoneDisplay} or message us on WhatsApp.`;
  const url = `/services/${service.slug}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "NSS Auto Engineers Ja-Ela",
      type: "website",
      images: service.image ? [{ url: service.image, alt: service.heading }] : undefined,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = findService((await params).slug);
  if (!service) notFound();

  const url = `${BASE_URL}/services/${service.slug}`;
  const partLinks = service.partCategories.flatMap((slug) => findCatalogCategory(slug) ?? []);
  const others = services.filter((s) => s.slug !== service.slug);
  const askUrl = `${contact.whatsappUrl}?text=${encodeURIComponent(
    `Hi NSS Auto Engineers, I'd like to ask about ${service.heading}.\nMy vehicle is: `
  )}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.heading,
      description: service.summary,
      url,
      areaServed: "Ja-Ela, Sri Lanka",
      provider: { "@type": "AutoRepair", name: "NSS Auto Engineers", url: BASE_URL, telephone: "+94716188187", address: contact.address },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.heading, item: url },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-28 pb-14 bg-white">
        <div className="max-w-[1100px] mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-accent">Home</Link>
            <ChevronRight size={14} />
            <Link href="/services" className="hover:text-accent">Services</Link>
            <ChevronRight size={14} />
            <span className="text-gray-900 font-medium">{service.name}</span>
          </nav>

          <div className={service.image ? "grid md:grid-cols-2 gap-8 md:gap-12 items-center" : "max-w-3xl"}>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{service.heading} in Ja-Ela</h1>
              {service.intro.map((p) => (
                <p key={p} className="text-gray-600 leading-relaxed mb-4">{p}</p>
              ))}
              <div className="flex flex-col sm:flex-row gap-3 mt-6 mb-5">
                <a
                  href={contact.phoneTel}
                  className="inline-flex items-center justify-center gap-2 bg-accent text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-dark transition-colors"
                >
                  <Phone size={18} />
                  Call {contact.phoneDisplay}
                </a>
                <a
                  href={askUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#25d366] text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
                >
                  <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" width={18} height={18} />
                  Ask on WhatsApp
                </a>
              </div>
              <p className="flex gap-2 text-sm text-gray-600 mb-2">
                <MapPin size={18} className="text-accent shrink-0" /> {contact.address}
              </p>
              <p className="flex gap-2 text-sm text-gray-600">
                <Clock size={18} className="text-accent shrink-0" /> {contact.hours}
              </p>
            </div>
            {service.image && (
              <div className="relative h-64 md:h-96 rounded-xl overflow-hidden bg-gray-100">
                <Image src={service.image} alt={service.heading} fill priority sizes="(max-width: 768px) 100vw, 530px" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-5">What we do</h2>
            <ul className="space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700">
                  <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-5">When to visit us</h2>
            <ul className="space-y-3">
              {service.signs.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700">
                  <AlertTriangle size={20} className="text-amber-500 shrink-0 mt-0.5" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common questions</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {service.faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-bold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          {partLinks.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-5">Related spare parts</h2>
              <div className="flex flex-wrap gap-3">
                {partLinks.map((c) => (
                  <Link key={c.slug} href={`/spare-parts?category=${c.slug}`} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-700 hover:border-accent hover:text-accent transition-colors">
                    {c.name}
                  </Link>
                ))}
              </div>
            </>
          )}

          <h2 className="text-2xl font-bold text-gray-900 mt-12 mb-5">Other services</h2>
          <div className="flex flex-wrap gap-3">
            {others.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-medium text-gray-700 hover:border-accent hover:text-accent transition-colors">
                {s.heading}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
