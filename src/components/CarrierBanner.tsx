import Link from "next/link";
import { ArrowRight, Truck } from "lucide-react";
import CarrierCallButtons from "@/components/carrier/CarrierCallButtons";

/** Homepage strip for the 24/7 islandwide carrier service. */
export default function CarrierBanner() {
  return (
    <section id="carrier" className="py-12 bg-gradient-to-br from-gray-900 via-gray-900 to-red-950 text-white">
      <div className="max-w-[1100px] mx-auto px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-red-200 text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" /> 24 hours · 7 days · Islandwide
          </span>
          <h2 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-3">
            <Truck className="text-accent shrink-0" size={32} /> Vehicle Carrier &amp; Breakdown Service
          </h2>
          <p className="text-gray-300 mb-4">
            Broken down anywhere in Sri Lanka? We pick up cars, SUVs, jeeps and vans and bring them to our
            workshop for repair, or transport them anywhere you need.
          </p>
          <Link href="/vehicle-carrier" className="inline-flex items-center gap-1.5 text-red-300 font-semibold hover:text-white">
            About our carrier service <ArrowRight size={16} />
          </Link>
        </div>
        <CarrierCallButtons light />
      </div>
    </section>
  );
}
