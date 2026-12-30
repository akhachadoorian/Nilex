import type { Metadata } from "next";
import Script from "next/script";
import Navigation from "@/components/layout/Navigation/Navigation";
import Footer from "@/components/layout/Footer/Footer";
import LenisProvider from "@/utils/LenisProvider";
import "@/styles/main.scss";

export const metadata: Metadata = {
    title: "Nilex Industrial | Safety & Industrial Supplies — Mobile, AL",
    description:
        "Nilex Industrial is a woman-owned, family-run safety and industrial supply company based in Mobile, AL. PPE, gloves, lighting, and more. Call (251) 458-9718.",
    robots: "index, follow",
    verification: {
        google: "YPMVenJkUa6BlbvxZn_rEaa1t4DCh2Ss5-9B3ZIO-Vw",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link
                    rel="preconnect"
                    href="https://fonts.gstatic.com"
                    crossOrigin="anonymous"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&family=Space+Grotesk:wght@300..700&display=swap"
                    rel="stylesheet"
                />
                <link rel="canonical" href="https://nilexindustrial.com/" />
                <link rel="icon" href="/favicon.ico" />
                <link rel="apple-touch-icon" href="/SmallLogo.png" />
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#000000" />

                {/* Local Business structured data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "LocalBusiness",
                            name: "Nilex Industrial and Safety Supplies",
                            description:
                                "Woman-owned, family-run industrial and safety supply company serving businesses across the Gulf Coast.",
                            url: "https://nilexindustrial.com",
                            email: "mark@nilexindustrial.com",
                            foundingDate: "2012",
                            address: {
                                "@type": "PostalAddress",
                                addressLocality: "Mobile",
                                addressRegion: "AL",
                                addressCountry: "US",
                            },
                            areaServed: [
                                "Mobile, AL",
                                "Gulf Coast",
                                "Alabama",
                                "Mississippi",
                            ],
                        }),
                    }}
                />
            </head>
            <body>
                <Script
                    src="https://www.googletagmanager.com/gtag/js?id=G-6P1VY6BZT4"
                    strategy="afterInteractive"
                />
                <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-6P1VY6BZT4');
        `}</Script>
                <LenisProvider>
                    <Navigation />
                    {children}
                    <Footer />
                </LenisProvider>
            </body>
        </html>
    );
}
