/**
 * Vehicle carrier / breakdown recovery service: islandwide, 24/7, run from
 * the Ja-Ela workshop. The district list drives one landing page per district
 * (/vehicle-carrier/[district]) so local searches ("carrier service Kandy")
 * find a page written for that area.
 *
 * Distances are approximate road distances from the Ja-Ela workshop.
 */

export const carrierContact = {
  phoneDisplay: "+94 71 572 2909",
  phoneLocal: "071 572 2909",
  phoneTel: "tel:+94715722909",
  whatsappUrl: "https://wa.me/94715722909",
  /** schema.org telephone */
  telephone: "+94715722909",
};

export const carrierVehicles = [
  { name: "Cars", detail: "Sedans, hatchbacks and hybrids such as Prius, Aqua, Axio and Vitz" },
  { name: "SUVs & jeeps", detail: "4x4s, SUVs and pickups such as Montero, Prado, Vezel and Hilux" },
  { name: "Vans", detail: "KDH, Caravan, Hiace and other passenger and goods vans" },
];

export interface District {
  slug: string;
  name: string;
  province: string;
  /** Main towns, the biggest first */
  towns: string[];
  /** Approximate road distance from Ja-Ela, km */
  km: number;
  /** The usual road from Ja-Ela */
  route: string;
  /** Slugs of neighbouring districts */
  nearby: string[];
}

export const districts: District[] = [
  // Western
  { slug: "colombo", name: "Colombo", province: "Western", km: 20, route: "the Negombo Road (A3) and Baseline Road", towns: ["Colombo", "Dehiwala-Mount Lavinia", "Moratuwa", "Sri Jayawardenepura Kotte", "Maharagama", "Kaduwela", "Homagama", "Kesbewa", "Avissawella"], nearby: ["gampaha", "kalutara", "ratnapura", "kegalle"] },
  { slug: "gampaha", name: "Gampaha", province: "Western", km: 15, route: "local roads from our Ja-Ela base", towns: ["Ja-Ela", "Negombo", "Gampaha", "Wattala", "Kelaniya", "Kadawatha", "Kiribathgoda", "Katunayake", "Minuwangoda", "Veyangoda", "Divulapitiya", "Nittambuwa"], nearby: ["colombo", "puttalam", "kurunegala", "kegalle"] },
  { slug: "kalutara", name: "Kalutara", province: "Western", km: 65, route: "the Southern Expressway (E01) or Galle Road (A2)", towns: ["Kalutara", "Panadura", "Horana", "Beruwala", "Aluthgama", "Matugama", "Bandaragama", "Ingiriya", "Agalawatta"], nearby: ["colombo", "galle", "ratnapura"] },
  // Central
  { slug: "kandy", name: "Kandy", province: "Central", km: 105, route: "the Kandy Road (A1)", towns: ["Kandy", "Peradeniya", "Katugastota", "Gampola", "Nawalapitiya", "Kundasale", "Digana", "Kadugannawa", "Akurana"], nearby: ["kegalle", "matale", "nuwara-eliya", "badulla", "kurunegala"] },
  { slug: "matale", name: "Matale", province: "Central", km: 130, route: "the Kandy Road (A1) and the A9", towns: ["Matale", "Dambulla", "Galewela", "Ukuwela", "Rattota", "Naula", "Sigiriya"], nearby: ["kandy", "kurunegala", "anuradhapura", "polonnaruwa"] },
  { slug: "nuwara-eliya", name: "Nuwara Eliya", province: "Central", km: 170, route: "Avissawella and Hatton (A7), or through Kandy", towns: ["Nuwara Eliya", "Hatton", "Talawakele", "Nanu Oya", "Walapane", "Ragala", "Maskeliya", "Kotagala"], nearby: ["kandy", "badulla", "ratnapura", "kegalle"] },
  // Southern
  { slug: "galle", name: "Galle", province: "Southern", km: 140, route: "the Southern Expressway (E01)", towns: ["Galle", "Hikkaduwa", "Ambalangoda", "Elpitiya", "Baddegama", "Karapitiya", "Unawatuna", "Bentota"], nearby: ["kalutara", "matara", "ratnapura"] },
  { slug: "matara", name: "Matara", province: "Southern", km: 180, route: "the Southern Expressway (E01)", towns: ["Matara", "Weligama", "Akuressa", "Dikwella", "Kamburupitiya", "Hakmana", "Deniyaya", "Mirissa"], nearby: ["galle", "hambantota", "ratnapura"] },
  { slug: "hambantota", name: "Hambantota", province: "Southern", km: 250, route: "the Southern Expressway (E01)", towns: ["Hambantota", "Tangalle", "Ambalantota", "Tissamaharama", "Beliatta", "Weeraketiya", "Sooriyawewa"], nearby: ["matara", "monaragala", "ratnapura"] },
  // Northern
  { slug: "jaffna", name: "Jaffna", province: "Northern", km: 380, route: "the A9 through Kurunegala, Anuradhapura and Vavuniya", towns: ["Jaffna", "Nallur", "Chavakachcheri", "Point Pedro", "Kopay", "Valvettithurai", "Tellippalai", "Karainagar"], nearby: ["kilinochchi"] },
  { slug: "kilinochchi", name: "Kilinochchi", province: "Northern", km: 320, route: "the A9 through Anuradhapura and Vavuniya", towns: ["Kilinochchi", "Paranthan", "Pallai", "Poonakary", "Akkarayan"], nearby: ["jaffna", "mullaitivu", "mannar"] },
  { slug: "mannar", name: "Mannar", province: "Northern", km: 280, route: "Puttalam and Anuradhapura, then the A14", towns: ["Mannar", "Pesalai", "Murunkan", "Madhu", "Talaimannar", "Nanattan"], nearby: ["vavuniya", "kilinochchi", "puttalam", "anuradhapura"] },
  { slug: "vavuniya", name: "Vavuniya", province: "Northern", km: 240, route: "the A9 through Kurunegala and Anuradhapura", towns: ["Vavuniya", "Cheddikulam", "Nedunkeni", "Omanthai", "Puvarasankulam"], nearby: ["anuradhapura", "mannar", "mullaitivu", "trincomalee"] },
  { slug: "mullaitivu", name: "Mullaitivu", province: "Northern", km: 320, route: "the A9 to Vavuniya, then the A34", towns: ["Mullaitivu", "Puthukudiyiruppu", "Oddusuddan", "Mankulam", "Mallavi"], nearby: ["kilinochchi", "vavuniya", "trincomalee"] },
  // Eastern
  { slug: "trincomalee", name: "Trincomalee", province: "Eastern", km: 250, route: "Kurunegala and Dambulla, then the A6", towns: ["Trincomalee", "Kinniya", "Kantale", "Mutur", "Nilaveli", "Kuchchaveli"], nearby: ["anuradhapura", "polonnaruwa", "batticaloa", "vavuniya"] },
  { slug: "batticaloa", name: "Batticaloa", province: "Eastern", km: 300, route: "Kurunegala, Dambulla and Polonnaruwa (A11)", towns: ["Batticaloa", "Kattankudy", "Eravur", "Valaichchenai", "Kaluwanchikudy", "Chenkalady", "Pasikudah"], nearby: ["polonnaruwa", "ampara", "trincomalee"] },
  { slug: "ampara", name: "Ampara", province: "Eastern", km: 330, route: "Kandy and Mahiyanganaya, or through Batticaloa", towns: ["Ampara", "Kalmunai", "Akkaraipattu", "Sammanthurai", "Pottuvil", "Dehiattakandiya", "Uhana"], nearby: ["batticaloa", "badulla", "monaragala", "polonnaruwa"] },
  // North Western
  { slug: "kurunegala", name: "Kurunegala", province: "North Western", km: 80, route: "the Central Expressway (E04) or the Kurunegala Road", towns: ["Kurunegala", "Kuliyapitiya", "Pannala", "Narammala", "Wariyapola", "Polgahawela", "Nikaweratiya", "Galgamuwa", "Mawathagama"], nearby: ["gampaha", "puttalam", "kegalle", "kandy", "matale", "anuradhapura"] },
  { slug: "puttalam", name: "Puttalam", province: "North Western", km: 100, route: "the Puttalam Road (A3) through Negombo and Chilaw", towns: ["Puttalam", "Chilaw", "Wennappuwa", "Marawila", "Nattandiya", "Dankotuwa", "Kalpitiya", "Anamaduwa"], nearby: ["gampaha", "kurunegala", "anuradhapura", "mannar"] },
  // North Central
  { slug: "anuradhapura", name: "Anuradhapura", province: "North Central", km: 185, route: "Kurunegala and the A28, or Puttalam", towns: ["Anuradhapura", "Kekirawa", "Medawachchiya", "Thambuttegama", "Eppawala", "Mihintale", "Nochchiyagama", "Kebithigollewa"], nearby: ["kurunegala", "puttalam", "matale", "polonnaruwa", "vavuniya", "trincomalee", "mannar"] },
  { slug: "polonnaruwa", name: "Polonnaruwa", province: "North Central", km: 210, route: "Kurunegala, Dambulla and Habarana (A11)", towns: ["Polonnaruwa", "Kaduruwela", "Hingurakgoda", "Medirigiriya", "Aralaganwila", "Manampitiya"], nearby: ["anuradhapura", "matale", "trincomalee", "batticaloa", "ampara"] },
  // Uva
  { slug: "badulla", name: "Badulla", province: "Uva", km: 220, route: "Ratnapura and Haputale, or through Kandy", towns: ["Badulla", "Bandarawela", "Haputale", "Welimada", "Mahiyanganaya", "Ella", "Passara", "Hali-Ela"], nearby: ["nuwara-eliya", "kandy", "monaragala", "ampara", "ratnapura"] },
  { slug: "monaragala", name: "Monaragala", province: "Uva", km: 260, route: "Ratnapura and Wellawaya, or the Southern Expressway", towns: ["Monaragala", "Wellawaya", "Buttala", "Bibile", "Kataragama", "Siyambalanduwa", "Thanamalwila"], nearby: ["badulla", "hambantota", "ampara", "ratnapura"] },
  // Sabaragamuwa
  { slug: "ratnapura", name: "Ratnapura", province: "Sabaragamuwa", km: 110, route: "Avissawella and the A4", towns: ["Ratnapura", "Balangoda", "Embilipitiya", "Pelmadulla", "Kuruwita", "Eheliyagoda", "Kahawatta", "Kalawana"], nearby: ["colombo", "kalutara", "kegalle", "nuwara-eliya", "badulla", "monaragala", "galle", "matara", "hambantota"] },
  { slug: "kegalle", name: "Kegalle", province: "Sabaragamuwa", km: 80, route: "the Kandy Road (A1)", towns: ["Kegalle", "Mawanella", "Warakapola", "Rambukkana", "Ruwanwella", "Yatiyantota", "Dehiowita", "Galigamuwa"], nearby: ["gampaha", "colombo", "kurunegala", "kandy", "ratnapura", "nuwara-eliya"] },
];

export const provinces = [
  "Western",
  "Central",
  "Southern",
  "Northern",
  "Eastern",
  "North Western",
  "North Central",
  "Uva",
  "Sabaragamuwa",
];

export function findDistrict(slug: string): District | undefined {
  return districts.find((d) => d.slug === slug);
}

/** A rough road time for the carrier, rounded to the half hour. */
export function travelTime(km: number): string {
  if (km <= 25) return "under an hour";
  const hours = Math.max(1, Math.round((km / 50) * 2) / 2);
  return hours === 1 ? "about an hour" : `about ${hours} hours`;
}

export const carrierFaqs = [
  {
    q: "Is your carrier service available 24 hours?",
    a: "Yes. Breakdown calls are answered 24 hours a day, 7 days a week, including Sundays, Poya days and public holidays. Call or WhatsApp 071 572 2909.",
  },
  {
    q: "Do you cover the whole of Sri Lanka?",
    a: "Yes. Our carrier runs islandwide, from Jaffna to Hambantota and from Colombo to the East coast. We can bring a broken-down vehicle to our Ja-Ela workshop or take it anywhere you need.",
  },
  {
    q: "Which vehicles can you carry?",
    a: "Cars, hybrids, SUVs, jeeps, pickups and vans such as the KDH, Caravan and Hiace.",
  },
  {
    q: "Can you take my car to your workshop for repair?",
    a: "Yes. Most of our carrier jobs end at our own workshop in Ja-Ela, where we repair engines, hybrids, gearboxes, suspension, brakes, cooling systems and electrical faults. You don't need a second company to tow it.",
  },
  {
    q: "Can you transport a vehicle that is not broken down?",
    a: "Yes. We also move vehicles that can't or shouldn't be driven, such as unregistered or newly bought vehicles, accident-damaged vehicles, or a car going to another garage or to a new owner in another town.",
  },
  {
    q: "How much does the carrier service cost?",
    a: "It depends mainly on the distance and the type of vehicle. Send your pickup location and destination on WhatsApp and we will give you a price before we set off.",
  },
  {
    q: "What should I do while I wait for the carrier?",
    a: "Move to a safe place away from traffic if you can, switch on your hazard lights, and send us your live location on WhatsApp so the driver can find you quickly.",
  },
];
