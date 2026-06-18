// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { FaLinkedinIn, FaWhatsapp, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1C4E3D] text-white pt-16 pb-8 border-t border-emerald-900 select-none">
      
      {/* 4-Column Responsive Grid */}
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-16">
        
        {/* COLUMN 1: About Us */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold tracking-tight footer-underline-accent">
            About Us
          </h3>
          <p className="text-[14.5px] text-gray-200 leading-relaxed font-medium">
            Petfoodbuffen is a leading exporter of high-quality Dog Food, buffalo meat products and other products related with buffalo.
          </p>
          {/* Circular Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a 
              href="https://www.linkedin.com/company/petfoodbuffen" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-8 h-8 rounded-full border border-emerald-700 bg-emerald-800/40 hover:bg-primary-hover transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn className="text-[14px]" />
            </a>
            <a 
              href="https://wa.me/919897400581" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center w-8 h-8 rounded-full border border-emerald-700 bg-emerald-800/40 hover:bg-primary-hover transition-colors duration-200"
              aria-label="WhatsApp"
            >
              <FaWhatsapp className="text-[15px]" />
            </a>
          </div>
        </div>

        {/* COLUMN 2: Quick Links */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold tracking-tight footer-underline-accent">
            Quick Links
          </h3>
          <ul className="space-y-3.5 text-[14.5px] font-medium text-gray-200">
            <li>
              <Link href="/" className="hover:text-accent transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/ourblogs" className="hover:text-accent transition-colors">
                Our Blogs
              </Link>
            </li>
            <li>
              <Link href="/aboutus" className="hover:text-accent transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contactus" className="hover:text-accent transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* COLUMN 3: Contact */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold tracking-tight footer-underline-accent">
            Contact
          </h3>
          <ul className="space-y-3.5 text-[14.5px] font-medium text-gray-200">
            <li>
              <a 
                href="mailto:support@petfoodbuffen.com" 
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <FaEnvelope className="text-[14px] opacity-80" />
                <span>support@petfoodbuffen.com</span>
              </a>
            </li>
            <li>
              <a 
                href="tel:+919897400581" 
                className="flex items-center gap-2.5 hover:text-accent transition-colors"
              >
                <FaPhoneAlt className="text-[13px] opacity-80" />
                <span>+91 9897-400-581</span>
              </a>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: Stay Updated */}
        <div className="space-y-5">
          <h3 className="text-xl font-bold tracking-tight footer-underline-accent">
            Stay Updated
          </h3>
          <p className="text-[14.5px] text-gray-200 leading-relaxed font-medium">
            Follow our LinkedIn newsletter for latest updates and new products.
          </p>
          <div className="pt-1.5">
            <a 
              href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7417503295415480320" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex h-11 items-center justify-center bg-[#0A66C2] hover:bg-[#004b87] text-white px-7 text-[14.5px] font-bold rounded-full transition-colors duration-300 shadow-sm"
            >
              Subscribe on LinkedIn
            </a>
          </div>
        </div>

      </div>

      {/* Bottom copyright & policy links bar */}
      <div className="border-t border-emerald-950 pt-8 mt-4">
        <div className="container mx-auto px-4 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[13.5px] font-medium text-gray-300">
          <div>
            © 2026 Petfoodbuffen. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
