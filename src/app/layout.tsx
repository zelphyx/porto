import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/motion/wrappers/MotionProvider";
import { CustomCursor } from "@/motion/wrappers/CustomCursor";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ilhami Rizqy R. Astiko | Fullstack, Backend & AI Systems Engineer",
  description:
    "Portfolio of Ilhami Rizqy Romadzoni Astiko, Fullstack & Backend Engineer and AI/RAG Systems Builder studying Informatics at Universitas Diponegoro (UNDIP).",
  keywords: [
    "Ilhami Rizqy Romadzoni Astiko",
    "Ilhami Rizqy",
    "Backend Engineer",
    "Fullstack Developer",
    "AI Systems Builder",
    "RAG Pipelines",
    "Next.js",
    "NestJS",
    "Universitas Diponegoro",
    "UNDIP",
  ],
  authors: [{ name: "Ilhami Rizqy Romadzoni Astiko" }],
  openGraph: {
    title: "Ilhami Rizqy R. Astiko | Fullstack, Backend & AI Systems Builder",
    description:
      "Building typed NestJS backends, relational PostgreSQL schemas, and applied computer vision and RAG pipelines.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink antialiased selection:bg-[var(--accent-primary)] selection:text-ink">
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-[#FFD600] focus:text-[#111111] focus:font-mono focus:font-semibold focus:text-xs focus:uppercase focus:px-4 focus:py-2.5 focus:border-3 focus:border-[#111111] focus:shadow-[4px_4px_0px_#111111]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
