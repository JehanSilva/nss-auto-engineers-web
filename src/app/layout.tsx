import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClickTracker from "@/components/ClickTracker";
import { CartProvider } from "@/components/cart/CartContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.nssauto.lk'),
  title: {
    default: "NSS Auto Engineers - Auto Repair & Spare Parts Shop in Ja-Ela",
    template: "%s | NSS Auto Engineers Ja-Ela"
  },
  description: "Expert auto repair services in Ja-Ela & best mechanic near Ja-Ela. Specializing in engine repair, hybrid battery service, vehicle scanning, A/C repair, and brake replacement. Open Monday to Saturday, 8:30am to 6:00pm. Visit our auto parts store for genuine spare parts for all vehicle makes, Toyota KDH & Maruti Suzuki parts, and Cworks filters. Full vehicle inspection and maintenance.",
  keywords: [
    "car repair shop in ja ela", 
    "auto repair in ja ela", 
    "Engine tune ups", 
    "ja-ela", 
    "automobile car repair",
    "Mechanic in Ja-Ela", 
    "Hybrid Repair Sri Lanka", 
    "Car Service Ja-Ela", 
    "NSS Auto Engineers", 
    "Sri Lanka Auto Repair",
    "Vehicle Scanning",
    "Genuine Spare Parts",
    "Car repair near me",
    "best mechanic in ja-ela",
    "Auto garage near reality plaza",
    "Auto garage in ja ela",
    "Car repair in ja-ela",
    "Auto shop open on Saturday",
    "Affordable car service",
    "Reliable auto repair shop",
    "Professional vehicle maintenance",
    "Brake pad replacement",
    "rotor resurfacing",
    "brake fluid flush",
    "ABS light diagnostics",
    "Engine rebuild",
    "timing belt replacement",
    "head gasket repair",
    "spark plug replacement",
    "Gearbox repair",
    "clutch replacement",
    "transmission fluid change",
    "automatic transmission service",
    "Shock absorber replacement",
    "power steering pump repair",
    "wheel alignment",
    "rack and pinion service",
    "Radiator leak repair",
    "water pump replacement",
    "coolant flush",
    "thermostat replacement",
    "Check engine light diagnosis",
    "ECU programming",
    "OBD-II scanning",
    "Battery health test",
    "alternator replacement",
    "starter motor repair",
    "jump-start service",
    "LED bulb installation",
    "wiring fault repairs",
    "Car A/C gas refill (recharge)",
    "A/C compressor repair",
    "heater core service",
    "cabin air filter change",
    "Car making squeaking noise when braking",
    "Engine overheating in traffic",
    "Steering wheel vibrating at high speeds",
    "White smoke coming from exhaust",
    "Car won't start but lights work",
    "Full vehicle inspection",
    "oil and filter change",
    "tire rotation",
    "emission test prep",
    "Collision repair",
    "dent removal",
    "windshield crack repair",
    "Hybrid battery testing",
    "electric vehicle motor service",
    "Auto electrical services",
    "Suspension repair and replacement",
    "Car diagnostic services",
    "Engine scanning and diagnostics",
    "Car regular servicing",
    "Auto AC repair and maintenance",
    "Oil change and filter replacement",
    "Brake inspection and servicing",
    "Exhaust system repair",
    "Fuel injector cleaning services",
    "Car battery replacement Ja-Ela",
    "Pre-purchase car inspection Sri Lanka",
    "Engine overhaul specialists",
    "Hybrid car maintenance",
    "Japanese car repair specialists",
    "European car repair Ja-Ela",
    "Diesel engine repair",
    "Petrol engine tune-up",
    "Radiator replacement",
    "Car AC gas charging",
    "Car diagnostic testing",
    "Car garage Ja-Ela",
    "Auto garage Sri Lanka",
    "Best auto garage near me",
    "Hybrid car garage",
    "Engine repair garage",
    "Mechanic garage in Ja-Ela",
    "Vehicle repair garage",
    "Local auto garage",
    "Trusted car garage",
    "Full service auto garage",
    "Carrier service",
    "Carrier service Sri Lanka",
    "24 hour carrier service",
    "Vehicle carrier service",
    "Breakdown service Sri Lanka",
    "Vehicle breakdown recovery",
    "Towing service Sri Lanka",
    "Carrier service Ja-Ela",
    "Carrier service near me"
  ],
  authors: [{ name: "NSS Auto Engineers" }],
  creator: "NSS Auto Engineers",
  publisher: "NSS Auto Engineers",
  openGraph: {
    title: "NSS Auto Engineers - Auto Repair & Spare Parts Shop in Ja-Ela",
    description: "Expert auto repair services in Ja-Ela. Specializing in engine repair, hybrid battery service, scanning, genuine spare parts for all vehicle makes, auto AC repair, and brake replacement. Best auto garage near Ja-Ela.",
    url: 'https://www.nssauto.lk',
    siteName: 'NSS Auto Engineers Ja-Ela',
    images: [
      {
        url: 'https://res.cloudinary.com/dklcexfun/image/upload/v1770638248/sponser-banner-2_jckbpp.png',
        width: 1366,
        height: 342,
        alt: 'NSS Auto Engineers Auto Repair Workshop in Ja-Ela',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NSS Auto Engineers - Auto Repair & Spare Parts in Ja-Ela',
    description: "Expert auto repair services in Ja-Ela. Specializing in engine repair, hybrid battery service, vehicle scanning, and genuine spare parts for all vehicle makes. Reliable mechanic and auto garage near Ja-Ela.",
    images: ['https://res.cloudinary.com/dklcexfun/image/upload/v1770638248/sponser-banner-2_jckbpp.png'],
  },
  icons: {
    icon: '/assets/favicon.png',
    shortcut: '/assets/favicon.png',
    apple: '/assets/favicon.png',  
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-T3HCZ4CYGS" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-T3HCZ4CYGS');
          `}
        </Script>
      </head>
      <body className={inter.className} suppressHydrationWarning={true}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": ["AutoRepair", "AutoPartsStore"],
              "name": "NSS Auto Engineers",
              "description": "Expert auto repair services in Ja-Ela & best mechanic near Ja-Ela. Specializing in engine repair, hybrid battery service, vehicle scanning, A/C repair, and brake replacement. We also run a spare parts shop with genuine and OEM parts for all vehicle makes.",
              "image": "https://res.cloudinary.com/dklcexfun/image/upload/v1770638248/sponser-banner-2_jckbpp.png",
              "url": "https://www.nssauto.lk",
              "telephone": "+94716188187",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "No. 272, Negombo Road, Thudella",
                "addressLocality": "Ja-Ela",
                "addressRegion": "Western Province",
                "addressCountry": "LK"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 7.086986,
                "longitude": 79.890152
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "08:30",
                "closes": "18:00"
              },
              "priceRange": "$$",
              "makesOffer": {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "24/7 Vehicle Carrier & Breakdown Recovery",
                  "url": "https://www.nssauto.lk/vehicle-carrier",
                  "areaServed": { "@type": "Country", "name": "Sri Lanka" }
                }
              }
            })
          }}
        />
        <ClickTracker />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}