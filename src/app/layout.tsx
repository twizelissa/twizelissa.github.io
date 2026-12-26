import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const radioCanadaBig = localFont({
  src: "../../public/fonts/radio-canada-big.woff2",
  variable: "--font-sans-loaded",
  display: "swap",
  preload: true,
});

const newsreaderItalic = localFont({
  src: "../../public/fonts/newsreader-italic.woff2",
  variable: "--font-editorial-loaded",
  style: "italic",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F8FB" },
    { media: "(prefers-color-scheme: dark)", color: "#0E121A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://twizelissa.github.io"),
  title: "Elissa Twizeyimana | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer with 3+ years shipping production web, backend, and ML systems across Japan and Africa. TypeScript, Next.js, Node.js, PostgreSQL, and Python.",
  authors: [{ name: "Elissa Twizeyimana", url: "https://twizelissa.github.io" }],
  openGraph: {
    title: "Elissa Twizeyimana | Full-Stack Software Engineer",
    description:
      "3+ years shipping production systems across Japan and Africa: SHA-256 hash-chained financial ledgers, Kyoto City Smart ID portal, and healthcare platforms for nearly 50 hospitals.",
    url: "https://twizelissa.github.io",
    siteName: "Elissa Twizeyimana",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Elissa Twizeyimana, Full-Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elissa Twizeyimana | Full-Stack Software Engineer",
    description:
      "Full-Stack Software Engineer shipping production Next.js, Node.js, PostgreSQL, and Python systems across Japan and Africa.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${radioCanadaBig.variable} ${newsreaderItalic.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
