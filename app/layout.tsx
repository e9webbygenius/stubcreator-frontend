import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://stubcreator.com"),

  title: {
    default: "StubCreator – Online Pay Stub Generator",
    template: "%s | StubCreator",
  },

  description:
    "Create professional pay stubs online with StubCreator. Generate accurate pay stubs quickly using easy-to-use templates.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "StubCreator – Online Pay Stub Generator",
    description:
      "Create professional pay stubs online with easy-to-use templates.",
    url: "https://stubcreator.com/",
    siteName: "StubCreator",
    type: "website",
    images: [
      {
        url: "/images/stubcreator-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "StubCreator Online Pay Stub Generator",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://stubcreator.com/#organization",
      name: "StubCreator",
      url: "https://stubcreator.com/",
    },
    {
      "@type": "WebSite",
      "@id": "https://stubcreator.com/#website",
      url: "https://stubcreator.com/",
      name: "StubCreator",
      publisher: {
        "@id": "https://stubcreator.com/#organization",
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
