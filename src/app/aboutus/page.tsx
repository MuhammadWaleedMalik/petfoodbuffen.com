// src/app/aboutus/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaShieldAlt, FaHandshake, FaGlobeAmericas, FaAward, FaArrowRight } from "react-icons/fa";

const values = [
  {
    title: "Uncompromising Quality",
    desc: "Every batch of raw meat or pet chews undergoes rigid inspection, temperature logs, and microbiologic laboratory clearance.",
    icon: FaAward
  },
  {
    title: "Global Compliance",
    desc: "We align with rigorous standards from APEDA, ISO, HACCP, FDA, and EU, ensuring absolute zero customs entry friction.",
    icon: FaShieldAlt
  },
  {
    title: "B2B Strategic Partnerships",
    desc: "We build long-term relationships with brands and wholesale importers, offering complete volume flexibility and tailored production.",
    icon: FaHandshake
  },
  {
    title: "Global Supply Chain Stability",
    desc: "Our robust shipping networks and cold chain integrations guarantee smooth, on-time bulk logistics.",
    icon: FaGlobeAmericas
  }
];

export default function AboutUs() {
  return (
    <div className="w-full">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-emerald-950 to-primary py-16 md:py-20 text-white select-none relative">
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            About Us
          </h1>
          <div className="h-[2px] bg-accent w-12 mx-auto"></div>
          <p className="text-[15px] md:text-[17px] text-gray-200 max-w-2xl mx-auto">
            A trusted leader in premium global pet treats and meat exports, delivering excellence to global wholesalers since 2010.
          </p>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl space-y-16">
          
          {/* Brand Presentation */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase underline-accent">
                Who We Are
              </h2>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                Petfoodbuffen stands at the forefront of international protein supply, operating as a premium processor and bulk exporter of high-quality animal byproducts. From bulk dog treats to frozen premium meat blocks, our products support major retail brands, agricultural distributors, and industrial manufacturers.
              </p>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                Headquartered in India with extensive global logistics routes, we source only from government-approved abattoirs. We run full state-of-the-art packaging lines equipped with the latest drying, freezing, and metal detection machinery, ensuring every master carton reaches your port in pristine condition.
              </p>
            </div>
            
            <div className="lg:col-span-5 bg-gray-50 border border-gray-100 p-8 rounded-2xl space-y-6">
              <h3 className="text-lg font-bold text-gray-900 uppercase">
                Enterprise Vision
              </h3>
              <p className="text-[14.5px] text-gray-600 leading-relaxed font-medium">
                "Our vision is to revolutionize the global pet treats and protein sourcing sector by combining traditional agricultural strength with modern biosecurity, sustainable zero-waste operations, and transparent B2B contract solutions."
              </p>
              <div className="text-[13px] font-black text-primary uppercase tracking-wider">
                — BOARD OF DIRECTORS, PETFOODBUFFEN
              </div>
            </div>
          </div>

          {/* Mission Block */}
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-8 md:p-12 space-y-6">
            <h2 className="text-2xl font-black text-primary uppercase">
              Our Core Mission
            </h2>
            <p className="text-[15.5px] text-gray-700 leading-relaxed font-medium">
              We strive to empower wholesale importers, pet food brands, and distributors with a robust, transparent, and completely worry-free supply chain. By maintaining absolute sanitary standards and investing in strict laboratory inspection protocols, we ensure the safety of every animal byproduct we export, fostering confidence in every shipment.
            </p>
          </div>

          {/* Core Values */}
          <div className="space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase">
                Our Core Values
              </h2>
              <div className="h-[2px] bg-accent w-10 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((v, idx) => {
                const Icon = v.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-100 p-6.5 rounded-xl flex gap-4 hover:shadow-sm transition-shadow">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="text-[18px]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-[16.5px] font-bold text-gray-900">
                        {v.title}
                      </h3>
                      <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                        {v.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Ready to Discuss Sourcing Options?
            </h3>
            <Link 
              href="/contactus"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-[14.5px] font-bold px-8 py-3.5 rounded-lg shadow-md transition-colors"
            >
              <span>Get in Touch with Our Team</span>
              <FaArrowRight className="text-[11px]" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
