import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AMAR Tours & Travels | Travel Agency in Calicut, Kerala",
    template: "%s | AMAR Tours & Travels",
  },
  description:
    "AMAR Tours & Travels in Poonoor, Calicut, Kerala. Flight ticket booking, visa assistance, holiday packages, Umrah packages from Kerala, and passport services.",
  openGraph: {
    title: "AMAR Tours & Travels | Discover the World with Confidence",
    description:
      "Explore extraordinary destinations and experience seamless journeys with AMAR Tours & Travels in Calicut, Kerala.",
    type: "website",
    locale: "en_IN",
    siteName: "AMAR Tours & Travels",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMAR Tours & Travels",
    description:
      "Flight tickets, visa assistance, holiday packages, Umrah packages, and passport services in Calicut, Kerala.",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "AMAR Tours & Travels",
  email: "qamartoursprn@gmail.com",
  telephone: ["+91-70348-13597", "+91-75588-66866", "+91-80757-17840"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Opp. HP Petrol Station, Poonoor, Unnikulam P.O",
    addressLocality: "Calicut",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-white text-[#191919] overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        {children}
      </body>
    </html>
  );
}
