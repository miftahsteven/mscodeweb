import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mscode.id"),
  title: "MSCODE — PT Mscode Inovasi Digital | Software Engineering, System Integration & AI",
  description:
    "PT Mscode Inovasi Digital adalah perusahaan software engineering, system integration, dan AI integration yang telah membangun sistem untuk BNPB, DSN-MUI, perbankan, kesehatan, dan korporasi di Indonesia.",
  openGraph: {
    title: "MSCODE — PT Mscode Inovasi Digital",
    description: "Software engineering, system integration & AI integration untuk institusi di Indonesia.",
    url: "https://mscode.id",
    siteName: "MSCODE",
    locale: "id_ID",
    type: "website",
    images: ["/assets/img/favicon/favicon-512.png"],
  },
  icons: {
    icon: [
      { url: "/assets/img/favicon/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/img/favicon/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/assets/img/favicon/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/assets/img/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0048AC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
