import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Harish Sivakumar — Full Stack Engineer | AI & Analytics | Cloud",
  description:
    "Personal portfolio of Harish Sivakumar, a Full Stack Engineer specializing in Applied AI, RAG pipelines, AWS serverless architecture, and analytics engineering.",
  keywords: [
    "Harish Sivakumar",
    "Full Stack Engineer",
    "AI Engineer",
    "Cloud Engineering",
    "AWS Lambda",
    "RAG",
    "Analytics Engineering",
    "Bennett University",
    "ZipTier",
  ],
  authors: [{ name: "Harish Sivakumar", url: "https://github.com/HarishSivakumar" }],
  openGraph: {
    title: "Harish Sivakumar — Full Stack Engineer | AI & Analytics",
    description:
      "Building intelligent products at the intersection of software, AI & data.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harish Sivakumar — Full Stack Engineer | AI & Analytics",
    description:
      "Building intelligent products at the intersection of software, AI & data.",
  },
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-[var(--btn-primary-bg)] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--btn-primary-text)]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
