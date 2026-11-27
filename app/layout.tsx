import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chintya Ayu Brillianti | Full Stack Developer",
  description:
    "Portfolio Chintya Ayu Brillianti, Full Stack Developer yang berfokus pada pengembangan aplikasi web, integrasi API, dan pengalaman pengguna.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <main className="min-h-screen bg-[var(--theme-background)] text-[var(--theme-text)]">
          <Navbar />
          {children}
          <Footer />
        </main>
        <Script
          id="portfolio-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try {
              const savedTheme = window.localStorage.getItem("portfolio-theme");
              if (savedTheme === "light" || savedTheme === "dark") {
                document.documentElement.dataset.theme = savedTheme;
              }
            } catch (error) {
              console.warn("Unable to restore the saved portfolio theme.", error);
            }`,
          }}
        />
      </body>
    </html>
  );
}
