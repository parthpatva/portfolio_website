import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  JetBrains_Mono,
  Source_Sans_3,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import { JsonLd } from "@/components/JsonLd";
import { portfolio } from "@/data/portfolio";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display-face",
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

const titleDefault = `${portfolio.name} — Software Engineer · FinTech · AI/ML · Mumbai`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f0f3f6" },
    { media: "(prefers-color-scheme: dark)", color: "#080c11" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: titleDefault,
    template: `%s · ${portfolio.siteName}`,
  },
  description: portfolio.seoDescription,
  applicationName: portfolio.siteName,
  keywords: portfolio.seoKeywords,
  authors: [{ name: portfolio.name, url: siteUrl }],
  creator: portfolio.name,
  publisher: portfolio.name,
  category: "technology",
  classification: "Portfolio",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: titleDefault,
    description: portfolio.seoDescription,
    type: "profile",
    locale: "en_IN",
    url: siteUrl,
    siteName: portfolio.siteName,
    images: [
      {
        url: absoluteUrl("/profile.jpg"),
        width: 1200,
        height: 1200,
        alt: `${portfolio.name} — Software Engineer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: titleDefault,
    description: portfolio.seoDescription,
    images: [absoluteUrl("/profile.jpg")],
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
  other: {
    "ai-purpose":
      "Personal portfolio of Parth Patva, Software Engineer specializing in FinTech, trade finance, Spring Boot, and AI/ML in Mumbai, India",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`light h-full antialiased ${display.variable} ${body.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');document.documentElement.style.colorScheme='dark';}else{document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}}catch(e){}})();`,
          }}
        />
        <JsonLd />
        <link rel="author" href={siteUrl} />
      </head>
      <body className="site-atmosphere min-h-full bg-background font-sans text-foreground">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
