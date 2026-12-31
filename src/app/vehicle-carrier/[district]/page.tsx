import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ChevronRight, Clock, MapPin, Route, Truck, Wrench } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CarrierCallButtons from "@/components/carrier/CarrierCallButtons";
import { carrierContact, carrierVehicles, districts, findDistrict, travelTime, type District } from "@/data/carrier";

const BASE_URL = "https://www.nssauto.lk";

type Props = { params: Promise<{ district: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return districts.map(({ slug }) => ({ district: slug }));
}

const townList = (towns: string[]) =>
  towns.length > 1 ? `${towns.slice(0, -1).join(", ")} and ${towns[towns.length - 1]}` : towns[0];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = findDistrict((await params).district);
  if (!d) return {};
  const title = `24/7 Vehicle Carrier Service in ${d.name} | Breakdown Recovery`;
  const description = `24 hour vehicle carrier and breakdown recovery in ${d.name} district, including ${d.towns
    .slice(0, 4)
    .join(", ")}. Cars, SUVs, jeeps and vans. Call 071 572 2909.`;
  const url = `/vehicle-carrier/${d.slug}`;
  return {
    title: { absolute: title },
    description,
    keywords: [
      `carrier service ${d.name}`,
      `vehicle carrier ${d.name}`,
      `breakdown service ${d.name}`,
      `towing service ${d.name}`,
      `24 hour carrier ${d.name}`,
      ...d.towns.slice(0, 5).map((t) => `carrier service ${t}`),
    ],
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "NSS Auto Engineers", type: "website" },
  };
}

function faqsFor(d: District) {
  const local = d.slug === "gampaha";
  return [
    {
      q: `How long does the carrier take to reach ${d.name}?`,
      a: local
        ? `Our carrier is based in Ja-Ela, inside Gampaha district, so we can usually reach you in ${d.towns.slice(0, 4).join(", ")} and nearby towns in well under an hour, depending on traffic.`
        : `Our carrier leaves from Ja-Ela. ${d.name} is about ${d.km} km away by ${d.route}, so it usually takes ${travelTime(d.km)} to reach you, depending on traffic and where exactly you are in the district.`,
    },
    {
      q: `Is the carrier available at night in ${d.name}?`,
      a: `Yes. We take breakdown calls 24 hours a day, 7 days a week, including Sundays and holidays. Call or WhatsApp ${carrierContact.phoneLocal}.`,
    },
    {
      q: `Can you bring my vehicle from ${d.name} to your workshop?`,
      a: `Yes. We can bring it to our workshop in Ja-Ela for repair, or take it to a garage, your home or any other address in ${d.name} or elsewhere in Sri Lanka.`,
    },
    {
      q: `How much is a carrier from ${d.name}?`,
      a: "The price depends on the distance and the type of vehicle. Send your pickup location and destination on WhatsApp and we will give you a price before we set off.",
    },
  ];
}

export default async function DistrictCarrierPage({ params }: Props) {
  const d = findDistrict((await params).district);
  if (!d) notFound();

  const url = `${BASE_URL}/vehicle-carrier/${d.slug}`;
  const faqs = faqsFor(d);
  const nearby = d.nearby.flatMap((slug) => findDistrict(slug) ?? []);
  const local = d.slug === "gampaha";

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `24/7 Vehicle Carrier Service in ${d.name}`,
      serviceType: "Vehicle carrier, towing and breakdown recovery",
      url,
      areaServed: [
        { "@type": "AdministrativeArea", name: `${d.name} District`, containedInPlace: { "@type": "Country", name: "Sri Lanka" } },
        ...d.towns.map((t) => ({ "@type": "City", name: t })),
      ],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      provider: {
        "@type": "AutoRepair",
        name: "NSS Auto Engineers",
        url: BASE_URL,
        telephone: carrierContact.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "No. 272, Negombo Road, Thudella",
          addressLocality: "Ja-Ela",
          addressRegion: "Western Province",
          addressCountry: "LK",
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Vehicle Carrier Service", item: `${BASE_URL}/vehicle-carrier` },
        { "@type": "ListItem", position: 3, name: d.name, item: url },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="pt-28 pb-14 bg-gradient-to-br from-gray-900 via-gray-900 to-red-950 text-white">
        <div className="max-w-[1100px] mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <Link href="/vehicle-carrier" className="hover:text-white">Vehicle Carrier</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">{d.name}</span>
          </nav>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-red-200 text-sm font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Available 24 hours · 7 days
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5 max-w-3xl">
            24/7 Vehicle Carrier &amp; Breakdown Service in {d.name}
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-8">
            Broken down in {d.name}? Our carrier picks up cars, SUVs, jeeps and vans anywhere in {d.name}{" "}
            district, including {townList(d.towns.slice(0, 5))}, and takes them to our workshop in Ja-Ela or wherever you need.
          </p>
          <CarrierCallButtons place={d.name} light />
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Route className="text-accent mb-3" size={26} />
            <h2 className="font-bold text-gray-900 mb-2">{local ? "Right in your district" : `About ${d.km} km from our base`}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {local
                ? "Our workshop and carrier are in Ja-Ela, so pickups across Gampaha district are quick."
                : `Our carrier comes from Ja-Ela by ${d.route}, usually reaching ${d.name} in ${travelTime(d.km)}.`}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Wrench className="text-accent mb-3" size={26} />
            <h2 className="font-bold text-gray-900 mb-2">Towed straight to repair</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Bring it to NSS Auto Engineers and our mechanics repair it in our own workshop, with parts from our own shop.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <Truck className="text-accent mb-3" size={26} />
            <h2 className="font-bold text-gray-900 mb-2">Or anywhere you need</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We also move vehicles from {d.name} to another garage, your home or another town anywhere in Sri Lanka.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Towns we cover in {d.name}</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {d.towns.map((t) => (
                <li key={t} className="flex items-center gap-2 text-gray-700">
                  <MapPin size={16} className="text-accent shrink-0" /> {t}
                </li>
              ))}
            </ul>
            <p className="text-sm text-gray-500 mt-4">and every other town and village in {d.name} district ({d.province} Province).</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Vehicles we carry</h2>
            <ul className="space-y-3">
              {carrierVehicles.map((v) => (
                <li key={v.name} className="flex gap-3">
                  <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                  <span className="text-gray-700"><strong className="text-gray-900">{v.name}</strong>: {v.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Carrier service in {d.name}: common questions</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {faqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-bold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>

          {nearby.length > 0 && (
            <>
              <h2 className="text-xl font-bold text-gray-900 mt-12 mb-4">Nearby districts</h2>
              <div className="flex flex-wrap gap-3">
                {nearby.map((n) => (
                  <Link key={n.slug} href={`/vehicle-carrier/${n.slug}`} className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-accent hover:text-accent transition-colors">
                    Carrier service in {n.name}
                  </Link>
                ))}
                <Link href="/vehicle-carrier#areas" className="px-4 py-2 rounded-full border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:border-accent hover:text-accent transition-colors">
                  All districts
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-14 bg-accent text-white">
        <div className="max-w-[1100px] mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Need a carrier in {d.name} now?</h2>
            <p className="text-red-100 flex items-center gap-2"><Clock size={16} /> Call or WhatsApp {carrierContact.phoneLocal}, 24 hours a day.</p>
          </div>
          <CarrierCallButtons place={d.name} light />
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
