// src/app/terms-of-service/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function TermsOfService() {
  return (
    <div className="w-full bg-white py-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl space-y-8">
        
        {/* Back Link */}
        <Link href="/" className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold text-[13.5px] transition-colors">
          <FaArrowLeft className="text-[10px]" />
          <span>Back to Home</span>
        </Link>

        {/* Title */}
        <h1 className="text-3xl font-black text-gray-900 leading-tight uppercase underline-accent">
          Terms of Service
        </h1>

        {/* Content */}
        <div className="prose max-w-none text-[15px] text-gray-600 leading-relaxed font-medium space-y-6">
          <p className="text-[14px] text-gray-400">Last updated: May 17, 2026</p>

          <p>
            Welcome to the B2B portal of Petfoodbuffen. By using this website, requesting wholesale quotes, or entering into export contracts with us, you agree to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            1. B2B Wholesale Focus
          </h2>
          <p>
            This website and our export services are designed strictly for business-to-business (B2B) trade. We do not sell retail quantities to individual consumers. By submitting quotation requests, you warrant that you are acting as an authorized corporate representative of a valid business entity.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            2. Quotes, Invoices, and Pricing
          </h2>
          <p>
            All prices provided by our trade representatives via email quotes are indicative and subject to final commercial agreements. Binding contracts are only established when a formal Proforma Invoice (PI) is signed by both parties and the agreed-upon deposit or Letter of Credit (L/C) is received.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            3. Quality, Inspection, and Shipping Terms
          </h2>
          <p>
            Unless specified otherwise in writing:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Shipping Terms:</strong> We primarily quote prices on FOB (Free On Board) or CIF (Cost, Insurance, and Freight) terms as per Incoterms 2020.</li>
            <li><strong>Quality Inspections:</strong> All microbiological tests and veterinary sanitary clearances are performed at our loading facilities before container dispatch. Buyer-nominated third-party inspections (e.g., SGS) must be arranged before port loading.</li>
            <li><strong>Compliance:</strong> Buyers are responsible for ensuring they possess the necessary import permits and licenses for animal byproducts in their destination ports.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            4. Limitation of Liability
          </h2>
          <p>
            Petfoodbuffen is not liable for shipping delays, customs rejections, or cargo detentions caused by shipping line disruptions, force majeure events, sudden national export/import policy changes, or the buyer's failure to provide correct port-entry paperwork.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            5. Governing Law
          </h2>
          <p>
            These terms and all subsequent trade contracts are governed by and construed in accordance with the laws of India. Any disputes arising under these terms shall be subject to the exclusive jurisdiction of the courts of Rampur, Uttar Pradesh, India.
          </p>
        </div>

      </div>
    </div>
  );
}
