import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, ChevronRight, Clock, MapPin, Truck, Wrench, Navigation, ShieldCheck } from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import CarrierCallButtons from "@/components/carrier/CarrierCallButtons";
import { contact } from "@/data/contact";
import { carrierContact, carrierFaqs, carrierVehicles, districts, provinces } from "@/data/carrier";

const BASE_URL = "https://www.nssauto.lk";
const URL = `${BASE_URL}/vehicle-carrier`;

const title = "24/7 Vehicle Carrier Service Islandwide in Sri Lanka | Breakdown Recovery";
const description =
  "24 hour vehicle carrier and breakdown recovery anywhere in Sri Lanka. We pick up broken-down cars, SUVs, jeeps and vans and bring them to our Ja-Ela workshop or anywhere you need. Call 071 572 2909.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "carrier service",
    "carrier service Sri Lanka",
    "vehicle carrier service",
    "24 hour carrier service",
    "carrier service near me",
    "breakdown service Sri Lanka",
    "vehicle breakdown recovery",
    "towing service Sri Lanka",
    "car towing service",
    "car carrier Sri Lanka",
    "van carrier service",
    "jeep carrier service",
    "accident vehicle transport",
    "islandwide carrier service",
    "carrier service Colombo",
    "carrier service Gampaha",
    "carrier service Ja-Ela",
  ],
  alternates: { canonical: "/vehicle-carrier" },
  openGraph: { title, description, url: "/vehicle-carrier", siteName: "NSS Auto Engineers", type: "website" },
};

const steps = [
  { icon: Clock, title: "Call or WhatsApp, any time", text: `Call ${carrierContact.phoneLocal}, day or night, and tell us what happened.` },
  { icon: Navigation, title: "Share your location", text: "Send your live location on WhatsApp so the driver can find you quickly." },
  { icon: Truck, title: "We load it safely", text: "The vehicle is loaded onto our carrier and secured for the journey." },
  { icon: Wrench, title: "Delivered where you need", text: "To our Ja-Ela workshop for repair, or to any address in Sri Lanka." },
];

export default function VehicleCarrierPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "24/7 Vehicle Carrier & Breakdown Recovery",
      serviceType: "Vehicle carrier, towing and breakdown recovery",
      description,
      url: URL,
      areaServed: [
        { "@type": "Country", name: "Sri Lanka" },
        ...districts.map((d) => ({ "@type": "AdministrativeArea", name: `${d.name} District` })),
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
      availableChannel: { "@type": "ServiceChannel", servicePhone: { "@type": "ContactPoint", telephone: carrierContact.telephone, contactType: "emergency", hoursAvailable: "Mo-Su 00:00-23:59" } },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: carrierFaqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Vehicle Carrier Service", item: URL },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="pt-28 pb-14 bg-gradient-to-br from-gray-900 via-gray-900 to-red-950 text-white">
        <div className="max-w-[1100px] mx-auto px-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-gray-400 mb-8">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white font-medium">Vehicle Carrier Service</span>
          </nav>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-red-200 text-sm font-semibold mb-5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> Available 24 hours · 7 days · Islandwide
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-5 max-w-3xl">
            24/7 Vehicle Carrier &amp; Breakdown Recovery Service in Sri Lanka
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-3">
            Broken down, had an accident, or need a vehicle moved? Our carrier picks up cars, SUVs, jeeps and vans
            anywhere in the country, and brings them to our Ja-Ela workshop for repair or to any destination you choose.
          </p>
          <p className="text-gray-400 mb-8" lang="si">
            24 පැය වාහන කැරියර් සේවාව — දිවයින පුරා. <span lang="ta">24 மணி நேர வாகன கேரியர் சேவை — நாடு முழுவதும்.</span>
          </p>
          <CarrierCallButtons light />
        </div>
      </section>

      {/* Two kinds of job */}
      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
            <Wrench className="text-accent mb-4" size={28} />
            <h2 className="text-xl font-bold text-gray-900 mb-3">Breakdown pickup to our workshop</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Your vehicle won&apos;t start, has overheated or has a gearbox, engine or electrical fault? We collect it from
              wherever it stopped and bring it straight to NSS Auto Engineers in Ja-Ela, where our mechanics find the fault and
              repair it. One call covers both the towing and the repair.
            </p>
            <Link href="/services" className="text-accent font-semibold hover:underline">See our repair services →</Link>
          </div>
          <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
            <Truck className="text-accent mb-4" size={28} />
            <h2 className="text-xl font-bold text-gray-900 mb-3">Vehicle transport anywhere in Sri Lanka</h2>
            <p className="text-gray-600 leading-relaxed">
              Need a broken-down or accident-damaged vehicle taken to another garage, your home or another town? We transport
              vehicles islandwide, including vehicles that can&apos;t be driven, unregistered or newly bought vehicles, and cars
              going to a new owner.
            </p>
          </div>
        </div>
      </section>

      {/* Vehicles + why us */}
      <section className="py-14 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Vehicles we carry</h2>
            <ul className="space-y-4">
              {carrierVehicles.map((v) => (
                <li key={v.name} className="flex gap-3">
                  <CheckCircle2 size={22} className="text-green-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">{v.name}</p>
                    <p className="text-sm text-gray-600">{v.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-5">Why call NSS Auto Engineers</h2>
            <ul className="space-y-4 text-gray-700">
              <li className="flex gap-3"><Clock size={22} className="text-accent shrink-0 mt-0.5" /> Answered 24 hours a day, every day of the year, including Sundays and holidays.</li>
              <li className="flex gap-3"><MapPin size={22} className="text-accent shrink-0 mt-0.5" /> Islandwide coverage: all 25 districts, from Jaffna to Hambantota.</li>
              <li className="flex gap-3"><Wrench size={22} className="text-accent shrink-0 mt-0.5" /> Our own workshop and spare parts shop at the end of the trip, serving drivers since {contact.foundedYear}.</li>
              <li className="flex gap-3"><ShieldCheck size={22} className="text-accent shrink-0 mt-0.5" /> Vehicles loaded and secured carefully, with the price agreed before we set off.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">How it works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ icon: Icon, title: t, text }, i) => (
              <li key={t} className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-accent text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <Icon size={20} className="text-accent" />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{t}</h3>
                <p className="text-sm text-gray-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Areas */}
      <section className="py-14 bg-white" id="areas">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Carrier service in every district</h2>
          <p className="text-gray-600 mb-8">Choose your district to see the towns we cover and how long the carrier takes to reach you.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {provinces.map((p) => (
              <div key={p}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-2">{p} Province</h3>
                <ul className="space-y-1.5">
                  {districts
                    .filter((d) => d.province === p)
                    .map((d) => (
                      <li key={d.slug}>
                        <Link href={`/vehicle-carrier/${d.slug}`} className="text-gray-800 hover:text-accent font-medium">
                          Carrier service in {d.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14">
        <div className="max-w-[1100px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common questions</h2>
          <div className="grid md:grid-cols-2 gap-6 md:gap-10">
            {carrierFaqs.map(({ q, a }) => (
              <div key={q}>
                <h3 className="font-bold text-gray-900 mb-2">{q}</h3>
                <p className="text-gray-600 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final call */}
      <section className="py-14 bg-accent text-white">
        <div className="max-w-[1100px] mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Broken down right now?</h2>
            <p className="text-red-100">Call or WhatsApp {carrierContact.phoneLocal}. We answer 24 hours a day, islandwide.</p>
          </div>
          <CarrierCallButtons light />
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
