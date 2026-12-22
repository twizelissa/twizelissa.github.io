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

export const metadata: Metadata = {
  title: "Elissa Twizeyimana | Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer building reliable web apps, secure backends, and clean APIs with Next.js, React, TypeScript, Node.js, Python, and PostgreSQL.",
  metadataBase: new URL("https://twizelissa.github.io"),
  openGraph: {
    title: "Elissa Twizeyimana | Full-Stack Software Engineer",
    description:
      "Building reliable web apps, secure backends, and clean APIs. 3+ years shipping production software across Japan and Africa.",
    type: "website",
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Elissa Twizeyimana Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elissa Twizeyimana | Full-Stack Software Engineer",
    description:
      "Building reliable web apps, secure backends, and clean APIs with Next.js, React, TypeScript, Node.js, Python, and PostgreSQL.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B0C10" },
    { media: "(prefers-color-scheme: light)", color: "#F6F9FD" },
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
    <html lang="en" data-theme="dark" suppressHydrationWarning className={radioCanadaBig.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
