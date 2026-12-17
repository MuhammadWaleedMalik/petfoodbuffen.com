// src/app/privacy-policy/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowLeft } from "react-icons/fa";

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>

        {/* Content */}
        <div className="prose max-w-none text-[15px] text-gray-600 leading-relaxed font-medium space-y-6">
          <p className="text-[14px] text-gray-400">Last updated: May 17, 2026</p>

          <p>
            At Petfoodbuffen, we take the privacy of our wholesale clients, suppliers, and website visitors seriously. This Privacy Policy describes how we collect, use, and share your business information when you use our website and submit wholesale quotation requests.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            1. Information We Collect
          </h2>
          <p>
            We collect information that you voluntarily provide to us when requesting B2B price lists, including:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Contact Details:</strong> Your name, phone number, business email address, and mailing address.</li>
            <li><strong>Business Context:</strong> Your company name, geographic target markets, product interest categories, and trade volumes.</li>
            <li><strong>Communication Logs:</strong> The content of your messages, inquiries, and subsequent email communications with our trade representatives.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            We use the collected business data strictly for trade operations and customer support:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To compile and send your custom product wholesale price quotes.</li>
            <li>To verify corporate credentials and regulatory clearance compliance.</li>
            <li>To arrange shipping logistics, custom clearance paperwork, and billing.</li>
            <li>To send updates regarding new product harvests, container availability, or export policy changes.</li>
          </ul>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            3. Data Sharing & Security
          </h2>
          <p>
            We do not sell, rent, or trade your business data to consumer marketing firms. We share data only with trusted third-party logistics firms, customs brokers, and laboratory inspectors solely to fulfill export contracts. We implement strong industry-standard administrative and technical security measures to protect your information.
          </p>

          <h2 className="text-lg font-bold text-gray-900 uppercase pt-2">
            4. Contact Our Compliance Team
          </h2>
          <p>
            If you have questions about this policy, or wish to update or delete your corporate information from our contact databases, please email us at <a href="mailto:contact@petfoodbuffen.invalid" className="text-primary hover:underline font-bold">contact@petfoodbuffen.invalid</a>.
          </p>
        </div>

      </div>
    </div>
  );
}
