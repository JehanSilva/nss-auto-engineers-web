import {
  Anchor, Car, CircleDashed, CircleDot, CloudRain, Cog, Disc, Droplet, Droplets, Filter, Flame,
  Fuel, Lightbulb, Link, Paperclip, Pipette, RefreshCw, Settings, Shield, Snowflake, SprayCan,
  Square, Syringe, Thermometer, Wind, Zap, ArrowDownUp, MoveVertical, Link2, AirVent, Navigation,
  Cable, Circle, DoorOpen, FlaskConical, Gauge, Layers, Torus, Wrench,
  type LucideIcon,
} from "lucide-react";

/**
 * The parts backend has no category field, so categories are matched on part names
 * (and, for vehicle brands, on compatible vehicle makes). A part can be in several categories.
 */
export interface CatalogCategory {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Part is in the category if its lowercased name matches any of these */
  match: RegExp[];
  /** ...and none of these */
  exclude?: RegExp[];
  /** Brand categories: also match parts whose compatible vehicles are this make */
  vehicleMake?: string;
}

export const partCategories: CatalogCategory[] = [
  { slug: "engine-oil", name: "Engine Oil", icon: Droplet, match: [/engine oil/, /\b\d{1,2}w-?\d{2}\b/, /motor oil/], exclude: [/filter|gear|treatment/] },
  { slug: "oil-filter", name: "Oil Filters", icon: Filter, match: [/oil filter/] },
  { slug: "air-filter", name: "Air Filters", icon: Wind, match: [/air filter/], exclude: [/cabin|clip/] },
  { slug: "cabin-filter", name: "Cabin Filters", icon: AirVent, match: [/cabin/] },
  { slug: "fuel-filter", name: "Fuel Filters", icon: Fuel, match: [/fuel filter/, /fule filter/] },
  { slug: "spark-plugs", name: "Spark Plugs", icon: Flame, match: [/spark plug/], exclude: [/tube|gasket|seal/] },
  { slug: "ignition-coils", name: "Ignition Coils", icon: Zap, match: [/ignition coil/] },
  { slug: "brake-pads", name: "Brake Pads", icon: Disc, match: [/brake pads?\b/, /disc pads?\b/] },
  { slug: "brake-shoes-liners", name: "Brake Shoes & Liners", icon: CircleDot, match: [/liner/, /brake shoes?\b/] },
  { slug: "brake-fluid", name: "Brake Fluid", icon: Droplets, match: [/brake (fluid|oil)/, /\bdot ?[345]\b/] },
  { slug: "brake-calipers-cylinders", name: "Brake Calipers & Cylinders", icon: Settings, match: [/caliper/, /brake cylinder/, /wheel cylinder/, /brake washer/] },
  { slug: "hub-bearings", name: "Hub & Wheel Bearings", icon: Cog, match: [/\bhub\b/, /bearing/, /ax(el|le) cone/], exclude: [/strut|shock/] },
  { slug: "arm-bush", name: "Arm Bush & Bushings", icon: Link2, match: [/arm bush/, /bushing/, /suspension bush/, /bed bush/], exclude: [/stabili[sz]er|shock/] },
  { slug: "stabilizer-links", name: "Stabilizer Links", icon: Link, match: [/stabili[sz]er link/], exclude: [/bush/] },
  { slug: "stabilizer-bush", name: "Stabilizer Bush", icon: Link2, match: [/stabili[sz]er (bar |link )?bush/, /\bd[- ]bush/] },
  { slug: "shock-mounts", name: "Shock Mounts", icon: ArrowDownUp, match: [/(shock|strut).*mount/, /mount.*(shock|strut)/] },
  { slug: "shock-bumpers-dust-covers", name: "Shock Bumpers & Dust Covers", icon: MoveVertical, match: [/bumper/, /dust cover/], exclude: [/boot/] },
  { slug: "cv-boot", name: "CV Boots", icon: Shield, match: [/\bcv\b.*boot/, /drive ?shaft boot/] },
  { slug: "rack-boot", name: "Rack Boots", icon: Shield, match: [/rack.*boot/] },
  { slug: "shock-boot", name: "Shock Boots", icon: Shield, match: [/shock.*boot/] },
  { slug: "oil-seals", name: "Oil Seals & O-Rings", icon: CircleDashed, match: [/\bseal\b/, /\bo-ring\b/], exclude: [/gasket|caliper|radiator/] },
  { slug: "gaskets", name: "Gaskets & Packings", icon: Square, match: [/gasket/, /packing/, /tappet cover/], exclude: [/sealastic|silicon/] },
  { slug: "belts", name: "Belts & Tensioners", icon: RefreshCw, match: [/\bbelt\b/, /tensioner/] },
  { slug: "bulbs", name: "Bulbs & Lights", icon: Lightbulb, match: [/bulb/, /head ?light/, /signal light/, /\bled\b/] },
  { slug: "coolant", name: "Coolant", icon: Snowflake, match: [/coolant/, /antifreeze/], exclude: [/thermostat|pipe/] },
  { slug: "radiator-cooling", name: "Radiator & Cooling", icon: Thermometer, match: [/radiator/, /water pump/, /thermostat/, /fan motor/], exclude: [/coolant(?!.*(thermostat|water outlet))/] },
  { slug: "transmission-fluid", name: "Transmission & Gear Oil", icon: Cog, match: [/\batf\b/, /\bcvtf?\b/, /transmission fluid/, /\bat fluid/, /gear ?box fluid/, /multi ?matic/, /gear (mega )?oil/], exclude: [/filter/] },
  { slug: "cleaners", name: "Cleaners", icon: SprayCan, match: [/cleaner/, /degreaser/], exclude: [/breather/] },
  { slug: "wiper-blades", name: "Wipers & Washer Parts", icon: CloudRain, match: [/wiper/, /windscreen washer/, /washer tank/] },
  { slug: "grease-sealants", name: "Grease & Sealants", icon: Pipette, match: [/\bgrease|joint grease/, /brake paste/, /sealastic/, /silicon/], exclude: [/boot/] },
  { slug: "engine-gearbox-mounts", name: "Engine & Gearbox Mounts", icon: Anchor, match: [/\bmount\b/, /engine mounting/], exclude: [/shock|strut|absorber/] },
  { slug: "steering-ball-joints", name: "Steering & Ball Joints", icon: Navigation, match: [/tie rod/, /rod end/, /ball joint/, /rack end/, /st(ee|ea)ring rack/, /power steering motor/], exclude: [/rack.*boot/] },
  { slug: "injectors-fuel-pump", name: "Injectors & Fuel Pumps", icon: Syringe, match: [/injector/, /fuel pump/], exclude: [/cleaner/] },
  { slug: "fuel-injector-orings", name: "Fuel Injector O-Rings", icon: Circle, match: [/injector o-?ring/] },
  { slug: "fuel-injector-rail-rubber", name: "Fuel Injector Rail Rubber", icon: Torus, match: [/injector.*rail rubber/] },
  { slug: "fuel-injector-manifold-rubber", name: "Fuel Injector Manifold Rubber", icon: CircleDashed, match: [/injector manifold rubber/] },
  { slug: "fuel-injector-spacer", name: "Fuel Injector Spacers", icon: Layers, match: [/injector spacer/] },
  { slug: "fuel-injector-filters", name: "Fuel Injector Filters", icon: Filter, match: [/injector filter/] },
  { slug: "clips-fasteners", name: "Clips & Cable Ties", icon: Paperclip, match: [/\bclip\b/, /cable tie/] },
  { slug: "shock-absorbers", name: "Shock Absorbers", icon: ArrowDownUp, match: [/shock absorber/], exclude: [/mount|boot|bumper|dust|bearing/] },
  { slug: "fluids-additives", name: "Other Fluids & Additives", icon: FlaskConical, match: [/battery water/, /power steering fluid/, /rust remover/, /oil treatment/] },
  { slug: "plugs-valves-hoses", name: "Sump Plugs, Valves & Hoses", icon: Wrench, match: [/sump plug/, /drain washer/, /\bpcv\b/, /ventilation hose/, /breather pipe/] },
  { slug: "cables-pedals", name: "Cables & Pedals", icon: Cable, match: [/(accelerator|clutch) cable/, /pedal/] },
  { slug: "electrical-sensors", name: "Electrical & Sensors", icon: Gauge, match: [/sensor/, /abs motor/, /air ?bag/] },
  { slug: "door-handles", name: "Door Handles", icon: DoorOpen, match: [/door handle/] },
];

export const brandCategories: CatalogCategory[] = [
  { slug: "toyota", name: "Toyota", icon: Car, match: [/toyota/], vehicleMake: "toyota" },
  { slug: "honda", name: "Honda", icon: Car, match: [/honda/], vehicleMake: "honda" },
  { slug: "suzuki", name: "Suzuki", icon: Car, match: [/suzuki/, /maruti/], vehicleMake: "suzuki" },
  { slug: "nissan", name: "Nissan", icon: Car, match: [/nissan/], vehicleMake: "nissan" },
  { slug: "mitsubishi", name: "Mitsubishi", icon: Car, match: [/mitsubishi/], vehicleMake: "mitsubishi" },
  { slug: "mazda", name: "Mazda", icon: Car, match: [/mazda/], vehicleMake: "mazda" },
  { slug: "daihatsu", name: "Daihatsu", icon: Car, match: [/daihatsu/], vehicleMake: "daihatsu" },
  { slug: "perodua", name: "Perodua", icon: Car, match: [/perodua/], vehicleMake: "perodua" },
];

export const allCatalogCategories = [...partCategories, ...brandCategories];

export function findCatalogCategory(slug: string | undefined): CatalogCategory | undefined {
  return slug ? allCatalogCategories.find((c) => c.slug === slug) : undefined;
}
