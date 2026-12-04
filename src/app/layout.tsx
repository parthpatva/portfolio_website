import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/Providers";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

// Fallback only: on Apple devices the CSS stack resolves to real SF Pro
// (-apple-system) before Inter is ever used. SF itself can't be bundled.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Brand display face for headings and the wordmark.
const displayFont = Space_Grotesk({
  variable: "--font-display-font",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${portfolio.siteName}`),
  title: {
    default: `${portfolio.siteName} · ${portfolio.name}`,
    template: `%s · ${portfolio.siteName}`,
  },
  description: portfolio.headline,
  applicationName: portfolio.siteName,
  keywords: [
    portfolio.siteName,
    portfolio.name,
    "Software Engineer",
    "Product Engineer",
    "FinTech",
    "Trade Finance",
    "Multi-tenant platforms",
    "Spring Boot",
    "Systems Design",
    "Technical Lead",
    "Founder",
    "AI / ML",
    "Machine Learning",
    "Full-stack ownership",
    "Veefin",
  ],
  authors: [{ name: portfolio.name }],
  openGraph: {
    title: `${portfolio.siteName} · ${portfolio.name}`,
    description: portfolio.headline,
    type: "website",
    locale: "en_IN",
    siteName: portfolio.siteName,
    images: [{ url: "/profile.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.siteName} · ${portfolio.name}`,
    description: portfolio.headline,
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${displayFont.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');if(t==='light'){document.documentElement.classList.remove('dark');document.documentElement.classList.add('light');document.documentElement.style.colorScheme='light';}else{document.documentElement.classList.add('dark');document.documentElement.classList.remove('light');document.documentElement.style.colorScheme='dark';}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="site-atmosphere min-h-full bg-background font-sans text-foreground">
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
