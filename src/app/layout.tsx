import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { Providers } from "@/components/Providers";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: `${portfolio.name} · ${portfolio.role}`,
    template: `%s · ${portfolio.name}`,
  },
  description: portfolio.headline,
  keywords: [
    portfolio.role,
    "Trade Finance",
    "FinTech",
    "AI Engineer",
    "Machine Learning",
    portfolio.name,
  ],
  authors: [{ name: portfolio.name }],
  openGraph: {
    title: `${portfolio.name} · ${portfolio.role}`,
    description: portfolio.headline,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/profile.jpg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} · ${portfolio.role}`,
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
      className={`${sora.variable} ${manrope.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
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
      </body>
    </html>
  );
}
