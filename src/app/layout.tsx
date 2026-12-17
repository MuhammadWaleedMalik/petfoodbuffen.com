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
  icons: {"icon":"/petfoodbuffen.png"},

  title: "petfoodbuffen",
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
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="petfoodbuffen.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/petfoodbuffen.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />petfoodbuffen.com</a></div>
        
        <AuthProvider>
          <Toaster richColors position="top-right" />
          <Header />
          <main className="flex-1 bg-white">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@petfoodbuffen.com</span>
      </aside>
      </body>
    </html>
  );
}
