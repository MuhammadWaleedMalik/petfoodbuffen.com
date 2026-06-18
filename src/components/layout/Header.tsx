// src/components/layout/Header.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaChevronDown, FaQuoteLeft, FaBars, FaTimes, FaUser, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

const companyLinks = [
  { name: "About Us", href: "/aboutus" },
  { name: "Process", href: "/process" },
  { name: "Quality & Standards", href: "/process#quality" },
  { name: "Private Label", href: "/private-label" },
];

const productLinks = [
  { name: "Dog Food & Chews", href: "/category/dog-food" },
  { name: "Frozen Meat Cuts", href: "/category/frozen-meat" },
  { name: "Omasum & Offal", href: "/category/omasum-offal" },
  { name: "Dry Guts & Tendons", href: "/category/tendons-frozen-hock" },
  { name: "Tail Hairs & Bristles", href: "/category/tail-hairs" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"company" | "products" | "user" | null>(null);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileCompanyOpen(false);
    setMobileProductsOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header
      className={`sticky top-0 w-full bg-white z-50 transition-shadow duration-300 border-b border-gray-100 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      {/* Top auth bar */}
      <div className="w-full bg-gray-900 text-white text-sm px-4 lg:px-8 py-1.5 flex justify-end items-center gap-4">
        {!loading && (
          <>
            {user ? (
              <div className="flex items-center gap-4">
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-1.5 text-yellow-400 hover:text-yellow-300 font-semibold transition-colors"
                  >
                    <FaTachometerAlt className="text-[11px]" />
                    Dashboard
                  </Link>
                )}
                <span className="flex items-center gap-1.5 text-gray-300">
                  <FaUser className="text-[10px] text-green-400" />
                  <span className="font-medium text-white">{user.username}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold transition-colors"
                >
                  <FaSignOutAlt className="text-[11px]" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link href="/login" className="text-gray-300 hover:text-white font-medium transition-colors">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="bg-primary hover:bg-primary-hover text-white font-semibold px-3 py-0.5 rounded-md text-xs transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </>
        )}
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-3.5 flex items-center justify-between">

        {/* LOGO & BRANDING */}
        <Link href="/" className="group flex items-center gap-3 select-none">
          <div className="relative w-12 h-12 flex-shrink-0">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              <circle cx="50" cy="50" r="47" fill="none" stroke="#dc2626" strokeWidth="2" />
              <circle cx="50" cy="50" r="43" fill="none" stroke="#1e3a8a" strokeWidth="1.5" />
              <path d="M50,7 A43,43 0 0,0 50,93 M50,7 A43,43 0 0,1 50,93" fill="none" stroke="#2563eb" strokeWidth="0.8" opacity="0.6" />
              <path d="M7,50 A43,43 0 0,0 93,50 M7,50 A43,43 0 0,1 93,50" fill="none" stroke="#2563eb" strokeWidth="0.8" opacity="0.6" />
              <ellipse cx="50" cy="50" rx="30" ry="43" fill="none" stroke="#2563eb" strokeWidth="0.8" opacity="0.6" />
              <ellipse cx="50" cy="50" rx="15" ry="43" fill="none" stroke="#2563eb" strokeWidth="0.8" opacity="0.6" />
              <line x1="7" y1="50" x2="93" y2="50" stroke="#2563eb" strokeWidth="1" opacity="0.8" />
              <line x1="50" y1="7" x2="50" y2="93" stroke="#2563eb" strokeWidth="1" opacity="0.8" />
              <path
                d="M50,42 c-1.5,0 -2.8,1.2 -2.8,2.7 c0,1.5 1.3,2.7 2.8,2.7 s2.8,-1.2 2.8,-2.7 C52.8,43.2 51.5,42 50,42 z 
                   M42.5,47 c-1.2,0 -2.2,1.2 -2.2,2.7 c0,1.5 1,2.7 2.2,2.7 s2.2,-1.2 2.2,-2.7 C44.7,48.2 43.7,47 42.5,47 z 
                   M57.5,47 c-1.2,0 -2.2,1.2 -2.2,2.7 c0,1.5 1,2.7 2.2,2.7 s2.2,-1.2 2.2,-2.7 C59.7,48.2 58.7,47 57.5,47 z 
                   M50,53 c-3.5,0 -7,2.5 -7,5.5 c0,2.5 3.5,4.5 7,4.5 s7,-2 7,-4.5 C57,55.5 53.5,53 50,53 z"
                fill="#dc2626"
              />
              <path id="textPath" d="M 12,50 A 38,38 0 1,1 88,50" fill="none" />
              <text className="text-[7.5px] font-black tracking-[0.2em] fill-red-700 uppercase">
                <textPath href="#textPath" startOffset="50%" textAnchor="middle">
                  PETFOODBUFFEN
                </textPath>
              </text>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-[20px] md:text-[23px] font-black tracking-tight leading-none text-gray-900 font-sans">
              Petfoodbuffen
            </span>
            <span className="text-[9px] md:text-[10px] font-black tracking-[0.18em] leading-none text-gray-400 mt-1 uppercase font-sans">
              Quality you can trust
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden lg:flex items-center gap-x-8">
          <Link
            href="/"
            className={`text-[14.5px] font-semibold transition-colors duration-200 ${
              pathname === "/" ? "text-primary" : "text-gray-700 hover:text-primary"
            }`}
          >
            Home
          </Link>

          {/* Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("company")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`text-[14.5px] font-semibold flex items-center gap-1.5 py-2 cursor-pointer transition-colors ${
                pathname.startsWith("/aboutus") || pathname.startsWith("/process") || pathname.startsWith("/private-label")
                  ? "text-primary"
                  : "text-gray-700 hover:text-primary"
              }`}
            >
              Company <FaChevronDown className="text-[9px] transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <AnimatePresence>
              {activeDropdown === "company" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg rounded-xl py-2 w-48 mt-1 z-50"
                >
                  {companyLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-2 text-[13.5px] text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("products")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              className={`text-[14.5px] font-semibold flex items-center gap-1.5 py-2 cursor-pointer transition-colors ${
                pathname.startsWith("/category")
                  ? "text-primary"
                  : "text-gray-700 hover:text-primary"
              }`}
            >
              Our Product Range <FaChevronDown className="text-[9px]" />
            </button>
            <AnimatePresence>
              {activeDropdown === "products" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg rounded-xl py-2 w-56 mt-1 z-50"
                >
                  {productLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="block px-4 py-2 text-[13.5px] text-gray-700 hover:bg-gray-50 hover:text-primary font-medium transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/ourblogs"
            className={`text-[14.5px] font-semibold transition-colors duration-200 ${
              pathname.startsWith("/ourblogs") || pathname.startsWith("/blog") ? "text-primary" : "text-gray-700 hover:text-primary"
            }`}
          >
            Our Blogs
          </Link>

          <Link
            href="/pricing"
            className={`text-[14.5px] font-semibold transition-colors duration-200 ${
              pathname === "/pricing" ? "text-primary" : "text-gray-700 hover:text-primary"
            }`}
          >
            Pricing
          </Link>
        </nav>

        {/* RIGHT ACTION */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/contactus"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover transition-colors duration-300 text-white font-bold text-[14px] px-5 py-2.5 rounded-md shadow-sm"
          >
            <FaQuoteLeft className="text-[11px] opacity-90" />
            <span>Get a Quote</span>
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 text-gray-800 hover:text-primary transition-colors focus:outline-none"
          aria-label="Toggle Mobile Menu"
        >
          {mobileMenuOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
        </button>
      </div>

      {/* MOBILE NAV DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-white border-t border-gray-100 shadow-inner overflow-hidden absolute top-full left-0 z-40"
          >
            <div className="px-5 py-6 space-y-4">
              <Link href="/" className="block text-[15px] font-bold text-gray-800 hover:text-primary py-1 border-b border-gray-50">
                Home
              </Link>

              {/* Company Collapsible */}
              <div className="border-b border-gray-50 py-1">
                <button
                  onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                  className="w-full flex items-center justify-between text-[15px] font-bold text-gray-800 hover:text-primary"
                >
                  <span>Company</span>
                  <FaChevronDown className={`text-[10px] transform transition-transform duration-200 ${mobileCompanyOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileCompanyOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 mt-2 space-y-2 overflow-hidden"
                    >
                      {companyLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="block py-1 text-[13.5px] text-gray-600 hover:text-primary font-medium">
                          {link.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Products Collapsible */}
              <div className="border-b border-gray-50 py-1">
                <button
                  onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                  className="w-full flex items-center justify-between text-[15px] font-bold text-gray-800 hover:text-primary"
                >
                  <span>Our Product Range</span>
                  <FaChevronDown className={`text-[10px] transform transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {mobileProductsOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pl-4 mt-2 space-y-2 overflow-hidden"
                    >
                      {productLinks.map((link) => (
                        <Link key={link.name} href={link.href} className="block py-1 text-[13.5px] text-gray-600 hover:text-primary font-medium">
                          {link.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link href="/ourblogs" className="block text-[15px] font-bold text-gray-800 hover:text-primary py-1 border-b border-gray-50">
                Our Blogs
              </Link>
              <Link href="/pricing" className="block text-[15px] font-bold text-gray-800 hover:text-primary py-1 border-b border-gray-50">
                Pricing
              </Link>
              <Link href="/contactus" className="block text-[15px] font-bold text-gray-800 hover:text-primary py-1 border-b border-gray-50">
                Contact Us
              </Link>

              {/* Mobile Auth Links */}
              {!loading && (
                <div className="pt-2 border-t border-gray-100">
                  {user ? (
                    <div className="space-y-3">
                      <p className="text-sm text-gray-500 font-medium">Signed in as <span className="text-gray-900 font-bold">{user.username}</span></p>
                      {user.role === "admin" && (
                        <Link href="/admin" className="block text-[14px] font-bold text-yellow-600 hover:text-yellow-700 py-1">
                          Admin Dashboard
                        </Link>
                      )}
                      <button onClick={handleLogout} className="block text-[14px] font-bold text-red-500 hover:text-red-700 py-1">
                        Logout
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-3">
                      <Link href="/login" className="flex-1 text-center py-2 border border-gray-200 rounded-md text-[14px] font-bold text-gray-700 hover:bg-gray-50">
                        Login
                      </Link>
                      <Link href="/signup" className="flex-1 text-center py-2 bg-primary text-white rounded-md text-[14px] font-bold hover:bg-primary-hover">
                        Sign Up
                      </Link>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2">
                <Link href="/contactus" className="w-full inline-flex h-11 items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-[14px] font-bold rounded-md shadow-sm transition-all">
                  <FaQuoteLeft className="text-[11px]" />
                  <span>Get a Quote</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
