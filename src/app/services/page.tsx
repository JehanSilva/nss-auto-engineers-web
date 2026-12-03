import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

const title = "Car Repair Services in Ja-Ela | NSS Auto Engineers";
const description =
  "Engine, hybrid, brake, suspension, radiator and A/C repair, plus vehicle scanning and welding at NSS Auto Engineers in Ja-Ela. Open Monday to Saturday.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/services" },
  openGraph: { title, description, url: "/services", siteName: "NSS Auto Engineers Ja-Ela", type: "website" },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      <section className="pt-32 pb-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Car Repair Services in Ja-Ela</h1>
          <p className="text-gray-600 max-w-2xl mb-10">
            Our workshop repairs hybrid, petrol and diesel vehicles. Choose a service to see what it covers and the warning signs to look for.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((s) => (
              <ServiceCard key={s.slug} href={`/services/${s.slug}`} title={s.heading} desc={s.summary} image={s.image} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
