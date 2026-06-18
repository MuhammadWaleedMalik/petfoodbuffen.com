import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Petfoodbuffen | Premium B2B Dog Food & Meat Exports Worldwide",
  description: "Petfoodbuffen is a trusted global exporter of premium dog food, bully sticks, frozen buffalo meat, and high-quality offal. Supplying reliability and safety standards worldwide.",
  keywords: "dog food export, frozen buffalo meat, bully sticks wholesale, pet treats supplier, animal hair export, B2B food exports",
  openGraph: {
    title: "Petfoodbuffen | Premium B2B Dog Food & Meat Exports Worldwide",
    description: "Trusted global exporter of premium dog food, frozen buffalo meat, and high-quality pet treats. Compliant with FDA, ISO, and HACCP standards.",
    url: "https://petfoodbuffen.com",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-white font-sans text-gray-900 antialiased">
        <AuthProvider>
          <Toaster richColors position="top-right" />
          <Header />
          <main className="flex-1 bg-white">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
