import Image from "next/image";
import { Phone } from "lucide-react";
import { carrierContact } from "@/data/carrier";

/** Call and WhatsApp buttons for the 24/7 carrier line. */
export default function CarrierCallButtons({ place, light = false }: { place?: string; light?: boolean }) {
  const text = place
    ? `Hi NSS Auto Engineers, I need a vehicle carrier in ${place}.\nPickup location: \nDestination: \nVehicle: `
    : "Hi NSS Auto Engineers, I need a vehicle carrier.\nPickup location: \nDestination: \nVehicle: ";
  const whatsapp = `${carrierContact.whatsappUrl}?text=${encodeURIComponent(text)}`;
  return (
    <div className="flex flex-col sm:flex-row gap-3 shrink-0">
      <a
        href={carrierContact.phoneTel}
        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold whitespace-nowrap transition-colors ${
          light ? "bg-white text-accent hover:bg-red-50" : "bg-accent text-white hover:bg-accent-dark"
        }`}
      >
        <Phone size={18} className="shrink-0" />
        Call {carrierContact.phoneLocal}
      </a>
      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 bg-[#25d366] text-white px-6 py-3 rounded-full font-semibold whitespace-nowrap hover:opacity-90 transition-opacity"
      >
        <Image src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="" width={18} height={18} className="shrink-0" />
        WhatsApp us
      </a>
    </div>
  );
}
