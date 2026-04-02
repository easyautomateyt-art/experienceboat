import type { Metadata } from "next";
import { Prompt, Playfair_Display_SC, Plus_Jakarta_Sans, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-prompt",
});

const playfairSc = Playfair_Display_SC({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "Inicio | Experience boat",
  description: "Alquilar un barco en Roses, nunca ha sido más fácil. En Experience boat creamos excursiones y aventuras inolvidables. Con y sin licencia.",
  keywords: ["alquiler de barcos", "roses", "costa brava", "barcos sin licencia", "excursiones"],
  openGraph: {
    title: "Inicio | Experience boat",
    description: "Alquilar un barco en Roses, nunca ha sido más fácil. En Experience boat creamos excursiones y aventuras inolvidables.",
    url: "https://experienceboat.es/",
    siteName: "Experience boat",
    images: [
      {
        url: "https://experienceboat.es/wp-content/uploads/2024/06/Logo.png",
        width: 710,
        height: 440,
      },
    ],
    locale: "es_ES",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org LocalBusiness + BoatRental
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "BoatReservation"], // Using a combination for better SEO
    "name": "Experience Boat",
    "image": "https://experienceboat.es/wp-content/uploads/2024/06/Logo.png",
    "@id": "https://experienceboat.es/",
    "url": "https://experienceboat.es/",
    "telephone": "+34623995700",
    "email": "info@experienceboat.es",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Av. Clot Franquest Nord",
      "addressLocality": "Roses",
      "addressRegion": "Girona",
      "postalCode": "17480",
      "addressCountry": "ES"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 42.2713962,
      "longitude": 3.1343284
    }
  };

  return (
    <html
      lang="es"
      className={`${prompt.variable} ${playfairSc.variable} ${jakarta.variable} ${barlowCondensed.variable} h-full antialiased selection:bg-gold/30 selection:text-navy-dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
