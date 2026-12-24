import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [...site.keywords],
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: { "id-ID": "/" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: site.locale,
    title: site.shortTitle,
    description: site.description,
    // og:image comes from src/app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: site.shortTitle,
    description: site.description,
  },
  icons: {
    icon: [
      { url: "/assets/img/favicon/favicon-32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/assets/img/favicon/favicon-16.png?v=2", sizes: "16x16", type: "image/png" },
      { url: "/assets/img/favicon/favicon-192.png?v=2", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/assets/img/favicon/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  formatDetection: { telephone: false, email: false, address: false },
  // Add your Google Search Console token here once the property is created:
  // verification: { google: "xxxxxxxxxxxx" },
};

export const viewport: Viewport = {
  themeColor: "#0048AC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <head>
        {/* Google tag (gtag.js) — Google Analytics 4 */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} />
        <script
          id="google-tag"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
