export interface Service {
  slug: string;
  /** Short name for cards and menus */
  name: string;
  /** Page heading, without the place name */
  heading: string;
  /** One line for cards and search results */
  summary: string;
  image?: string;
  intro: string[];
  includes: string[];
  signs: string[];
  faqs: { q: string; a: string }[];
  /** Slugs from partCatalogCategories.ts */
  partCategories: string[];
}

const IMG = "https://res.cloudinary.com/dklcexfun/image/upload";

export const services: Service[] = [
  {
    slug: "engine-repair",
    name: "Engine Services",
    heading: "Engine Repair & Tune-Ups",
    summary: "Expert engine tune ups, complete overhauling, and automobile car repair diagnostics.",
    image: `${IMG}/v1770638241/engine-repair_sktvj2.png`,
    intro: [
      "An engine problem usually starts small: a rough idle, a little smoke or worse fuel economy. Finding the cause early often prevents a bigger repair.",
      "Our Ja-Ela workshop works on petrol, diesel and hybrid vehicles, from a simple tune-up to a complete overhaul.",
    ],
    includes: ["Engine tune-ups", "Fault finding and diagnostics", "Complete engine overhauls", "Spark plug, ignition coil and filter replacement", "Gasket and oil leak repairs", "Engine mount replacement"],
    signs: ["The check engine light is on", "Rough idling or shaking", "Loss of power", "White, blue or black exhaust smoke", "Knocking or ticking noises", "Oil leaks, or the oil level keeps dropping"],
    faqs: [
      { q: "Can I drive with the check engine light on?", a: "If the light is flashing or the car has lost power, stop driving as soon as it is safe and call us. If it is steady and the car feels normal, have it scanned soon." },
      { q: "Why is there smoke from my exhaust?", a: "Lasting white smoke can mean coolant is entering the engine, blue smoke usually means it is burning oil, and black smoke means too much fuel. An inspection is needed to be sure." },
    ],
    partCategories: ["engine-oil", "spark-plugs", "ignition-coils", "gaskets", "engine-gearbox-mounts"],
  },
  {
    slug: "hybrid-repair",
    name: "Hybrid & General",
    heading: "Hybrid & General Car Repair",
    summary: "Specialized auto repair in Ja-Ela for Hybrid, Gasoline, and Diesel vehicles.",
    image: `${IMG}/v1770638258/hybrid_i2nmsc.png`,
    intro: [
      "Hybrid cars have a high-voltage battery and an electric drive as well as an engine, so they need different checks from an ordinary car.",
      "We service hybrid vehicles alongside petrol and diesel cars, including hybrid battery service and regular maintenance.",
    ],
    includes: ["Hybrid battery service", "Hybrid system fault finding", "Regular servicing for petrol, diesel and hybrid vehicles", "Oil and filter changes", "General mechanical repairs"],
    signs: ["A hybrid system warning light", "Fuel economy has dropped", "The battery level rises and falls quickly", "The battery cooling fan is louder than usual", "The car is due for a service"],
    faqs: [
      { q: "Does a hybrid warning light mean I need a new battery?", a: "Not always. Other parts of the hybrid system can also turn the light on, so the car should be checked before anything is replaced." },
      { q: "Can I open the hybrid battery myself?", a: "No. It carries a dangerously high voltage and should only be handled by trained people." },
    ],
    partCategories: ["engine-oil", "oil-filter", "air-filter", "spark-plugs", "transmission-fluid"],
  },
  {
    slug: "vehicle-scanning",
    name: "Scanning",
    heading: "Vehicle Scanning & Diagnostics",
    summary: "Advanced computer diagnostics and ECU programming.",
    image: `${IMG}/v1770638255/scanning_lfuoln.png`,
    intro: [
      "Modern cars store fault codes when something goes wrong. A computer scan reads those codes and points the mechanic to the right area.",
      "A code is a clue, not always the final answer. The fault should be confirmed before parts are replaced.",
    ],
    includes: ["Computer diagnostics", "Reading and clearing fault codes", "Warning light checks", "ECU programming"],
    signs: ["The check engine light is on", "An ABS or airbag light is on", "The car goes into limp mode", "Poor fuel economy or rough running", "You are about to buy a used car"],
    faqs: [
      { q: "Will clearing the code fix my car?", a: "No. Clearing a code only turns the light off. If the fault is still there, the light will usually come back." },
      { q: "Should I scan a used car before buying it?", a: "Yes. A scan can show stored faults you would not notice on a test drive, but it does not replace a full inspection." },
    ],
    partCategories: ["electrical-sensors", "ignition-coils", "spark-plugs"],
  },
  {
    slug: "suspension-repair",
    name: "Suspension",
    heading: "Suspension Repair",
    summary: "Shock absorbers, control arms, and full suspension restoration.",
    image: `${IMG}/v1770638242/suspension_j7cdmq.png`,
    intro: [
      "Suspension keeps your tyres on the road. Worn parts make the ride rough, wear out tyres and can make the car harder to control.",
      "We repair suspension and stock many of the parts needed, such as bushes, links, mounts and boots.",
    ],
    includes: ["Shock absorber replacement", "Control arm and arm bush replacement", "Stabilizer link and bush replacement", "Shock mount and boot replacement", "Ball joint and tie rod end replacement", "Full suspension restoration"],
    signs: ["Knocking over bumps", "The car bounces after a bump", "Uneven tyre wear", "The car pulls to one side", "The steering feels loose", "Oil on a shock absorber"],
    faqs: [
      { q: "Should shock absorbers be replaced in pairs?", a: "It is usually best to replace both on the same axle, so the left and right sides behave the same." },
      { q: "What causes a knocking sound over bumps?", a: "Common causes are worn stabilizer links, bushes, ball joints or shock mounts. An inspection will show which one." },
    ],
    partCategories: ["shock-absorbers", "shock-mounts", "arm-bush", "stabilizer-links", "steering-ball-joints"],
  },
  {
    slug: "radiator-repair",
    name: "Radiator",
    heading: "Radiator & Cooling System Repair",
    summary: "Radiator repair, flushing, and cooling system maintenance.",
    image: `${IMG}/v1770638243/radiator_betlye.png`,
    intro: [
      "The cooling system stops your engine from overheating. Ignoring a small leak can lead to serious engine damage.",
      "We repair and flush radiators and look after the rest of the cooling system.",
    ],
    includes: ["Radiator repair", "Radiator and coolant flushing", "Radiator tank replacement", "Water pump and thermostat replacement", "Radiator fan motor replacement", "Coolant leak checks"],
    signs: ["The temperature gauge is rising", "Coolant keeps going down", "A puddle under the car", "A sweet smell", "Steam from the bonnet", "Rusty or dirty coolant"],
    faqs: [
      { q: "What should I do if my car overheats?", a: "Stop somewhere safe and turn the engine off. Never open a hot radiator cap, because boiling coolant can spray out. Let the engine cool and call for help." },
      { q: "Why does my car overheat only in traffic?", a: "In slow traffic the radiator depends on its fan. A faulty fan is a common cause, along with low coolant or a blocked radiator." },
    ],
    partCategories: ["radiator-cooling", "coolant"],
  },
  {
    slug: "brake-repair",
    name: "Brakes",
    heading: "Brake Repair & Replacement",
    summary: "Brake replacement with brake pads, shoes and brake fluid from our own parts shop.",
    intro: [
      "Brakes are the most important safety system on your car. Noise or a change in how the pedal feels should be checked right away.",
      "We replace worn brake parts, and our shop stocks pads, shoes, fluid and caliper parts for many vehicles.",
    ],
    includes: ["Brake inspection", "Brake pad replacement", "Brake shoe and liner replacement", "Brake fluid replacement", "Caliper and wheel cylinder repair"],
    signs: ["Squeaking or grinding", "A soft or low brake pedal", "The car takes longer to stop", "Shaking when braking", "The brake warning light is on", "The car pulls to one side"],
    faqs: [
      { q: "Why do my brakes squeak?", a: "Squeaking often means the pads are worn, but dust or moisture can also cause it. Grinding is more serious, so stop driving and have it checked." },
      { q: "What does a soft brake pedal mean?", a: "It can mean air in the system, low fluid or a leak. Do not keep driving. Call us for help." },
    ],
    partCategories: ["brake-pads", "brake-shoes-liners", "brake-fluid", "brake-calipers-cylinders"],
  },
  {
    slug: "ac-repair",
    name: "A/C Repair",
    heading: "Car A/C Repair",
    summary: "Car A/C repair and maintenance, with cabin filters in stock.",
    intro: [
      "Weak or warm air from the vents can come from something simple, like a blocked cabin filter, or from a fault in the A/C system.",
      "Finding the real cause first avoids paying for repairs that do not last.",
    ],
    includes: ["A/C fault checks", "A/C repair and maintenance", "Cabin filter replacement"],
    signs: ["The air is not cold", "Weak airflow", "A bad smell from the vents", "Noise when the A/C is on", "Water inside the car"],
    faqs: [
      { q: "Does my A/C just need more gas?", a: "The gas should not run out in a sealed system. If it is low, there is probably a leak that should be found and fixed." },
      { q: "Can a cabin filter affect my A/C?", a: "Yes. A dirty filter reduces airflow and can cause a bad smell." },
    ],
    partCategories: ["cabin-filter", "belts"],
  },
  {
    slug: "welding",
    name: "Welding",
    heading: "Vehicle Welding",
    summary: "Professional arc and gas welding for chassis and exhaust.",
    image: `${IMG}/v1770638248/welding_jbdntj.png`,
    intro: [
      "Rust, cracks and broken exhaust joints are often repaired by welding.",
      "We do arc and gas welding for vehicle chassis and exhaust systems.",
    ],
    includes: ["Arc welding", "Gas welding", "Chassis welding", "Exhaust welding"],
    signs: ["A loud or leaking exhaust", "Cracks or rust in metal parts", "A loose or hanging exhaust", "A bracket has broken off"],
    faqs: [
      { q: "Can a broken exhaust be welded?", a: "Often, yes. If the metal around the break is too rusty, replacing that section may be better." },
      { q: "Is a leaking exhaust dangerous?", a: "Yes. Exhaust gas can enter the cabin, so have it checked as soon as possible." },
    ],
    partCategories: [],
  },
  {
    slug: "hydraulic-press",
    name: "Hydraulic",
    heading: "Hydraulic Press Work",
    summary: "Bushing replacement and heavy-duty pressing works.",
    image: `${IMG}/v1770638243/pressing_o2za9w.png`,
    intro: [
      "Some bushes and bearings fit so tightly that they need a hydraulic press to remove and install them.",
      "Pressing parts properly helps avoid damage to the new part and the arm or hub it fits into.",
    ],
    includes: ["Bush removal and fitting", "Control arm bush replacement", "Heavy-duty pressing work"],
    signs: ["Knocking from the suspension", "Cracked or loose bushes", "You have a new bush or bearing that needs pressing"],
    faqs: [
      { q: "Can you press a bush without replacing the whole arm?", a: "Often, yes, if a separate bush is available and the arm is in good condition." },
      { q: "Can I ask about a part I have already bought?", a: "Yes. Send us a photo of the part on WhatsApp and we will tell you if we can help." },
    ],
    partCategories: ["arm-bush", "stabilizer-bush", "hub-bearings"],
  },
];

export function findService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
