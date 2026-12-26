import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const radioCanadaBig = localFont({
  src: "../../public/fonts/radio-canada-big.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-sans-loaded",
  preload: true,
});

const newsreaderItalic = localFont({
  src: "../../public/fonts/newsreader-italic.woff2",
  weight: "400 600",
  style: "italic",
  display: "swap",
  variable: "--font-serif-loaded",
  preload: true,
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../../public/fonts/ibm-plex-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/ibm-plex-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-mono-loaded",
  preload: true,
});

export const metadata: Metadata = {
  title: "Elissa Twizeyimana | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer shipping production fintech, civic, and healthcare systems across Japan and Africa with Next.js, React, TypeScript, Node.js, Python, and PostgreSQL.",
  metadataBase: new URL("https://twizelissa.github.io"),
  openGraph: {
    title: "Elissa Twizeyimana | Full-Stack Software Engineer",
    description:
      "3+ years shipping production systems across Japan and Africa: SHA-256 financial ledgers, Kyoto City civic apps, and ~50-hospital healthcare platforms.",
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
      "Full-Stack Software Engineer building production fintech, civic, and AI systems with Next.js, TypeScript, Node.js, and PostgreSQL.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07090F" },
    { media: "(prefers-color-scheme: light)", color: "#F6F8FC" },
  ],
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${radioCanadaBig.variable} ${newsreaderItalic.variable} ${ibmPlexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
