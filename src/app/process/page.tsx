// src/app/process/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle, FaThermometerHalf, FaVials, FaBoxes, FaShieldVirus, FaDolly } from "react-icons/fa";

const steps = [
  {
    title: "1. Raw Material Selection",
    desc: "We buy raw materials only from government-approved abattoirs. Every animal carcass receives rigorous veterinary check-ups before entering our processing lines, ensuring complete health clearance.",
    icon: FaCheckCircle
  },
  {
    title: "2. Clean Room Processing",
    desc: "All cutting, washing, and prep are done inside state-of-the-art temperature-controlled rooms (12°C). Staff adhere to strict sanitary, gowning, and PPE protocols to maintain maximum hygiene.",
    icon: FaThermometerHalf
  },
  {
    title: "3. Slow Dehydration (For Dog Treats)",
    desc: "Bully sticks, yak chews, and dried tendons are slow-baked inside advanced convection ovens at constant pasteurizing temperatures for over 72 hours. This lock-in natural aromas while completely killing pathogens.",
    icon: FaShieldVirus
  },
  {
    title: "4. Microbiological Testing",
    desc: "We perform full in-house and third-party laboratory tests on every product batch, screening for Salmonella, E. Coli, and moisture content, alongside comprehensive metal detection checks.",
    icon: FaVials
  },
  {
    title: "5. Custom Retail & Master Packaging",
    desc: "Products are vacuum-packed or bagged with oxygen absorbers in a dry room. They are packed in moisture-resistant master cartons complete with customized labels and barcode applications.",
    icon: FaBoxes
  },
  {
    title: "6. Cold Chain Shipping & Dispatch",
    desc: "Frozen meat blocks and offal shipments are loaded directly into pre-cooled refrigerated containers (-18°C) equipped with active temperature data loggers for seamless ocean shipping.",
    icon: FaDolly
  }
];

export default function Process() {
  return (
    <div className="w-full">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-emerald-950 to-primary py-16 md:py-20 text-white select-none relative">
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            Our Process & Standards
          </h1>
          <div className="h-[2px] bg-accent w-12 mx-auto"></div>
          <p className="text-[15px] md:text-[17px] text-gray-200 max-w-2xl mx-auto">
            From raw materials selection to secure global ocean cargo, we implement zero-compromise sanitary and manufacturing operations.
          </p>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl space-y-20">
          
          {/* Introduction block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase underline-accent">
                Hygiene-First Production
              </h2>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                At Petfoodbuffen, our processing plant represents the peak of food safety and manufacturing precision. Operating in full compliance with ISO 9001:2015 and HACCP principles, we design our workflows to isolate raw meat receiving, clean room processing, drying ovens, packing lines, and dispatch bays, preventing cross-contamination completely.
              </p>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                Whether supplying food-grade frozen buffalo meat or premium organic dog chews, we enforce absolute traceability down to the origin farm for every bulk container dispatched.
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 space-y-4">
              <h3 className="text-[18px] font-black text-primary uppercase">
                Biosecurity Operations
              </h3>
              <ul className="space-y-3 text-[14.5px] text-gray-700 font-medium">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✔</span>
                  <span>Constant air-filtration and positive-pressure clean rooms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✔</span>
                  <span>Strict wet and dry sanitization routines after every shift.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✔</span>
                  <span>Active temperature logs across all cold rooms and ovens.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-600 mt-1">✔</span>
                  <span>Continuous veterinary supervision on abattoir floors.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Process Steps */}
          <div className="space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase">
                Step-by-Step Export Process
              </h2>
              <div className="h-[2px] bg-accent w-10 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-100 p-6.5 rounded-xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-primary">
                      <Icon className="text-[18px]" />
                    </div>
                    <h3 className="text-[16.5px] font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-[13.5px] text-gray-500 leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quality & Standards anchor section */}
          <div id="quality" className="bg-gradient-to-br from-emerald-950 to-primary text-white rounded-2xl p-8 md:p-12 space-y-8 select-none">
            <div className="space-y-3">
              <span className="text-[12px] font-black text-emerald-300 uppercase tracking-widest">REGULATORY & SANITARY LAWS</span>
              <h2 className="text-2xl md:text-3xl font-black uppercase">
                Rigorous Laboratory Inspections
              </h2>
              <div className="h-[2px] bg-accent w-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[15px] text-gray-200">
              <div className="space-y-4">
                <h3 className="font-bold text-white text-lg">Pathogen-Free Guarantee</h3>
                <p className="leading-relaxed">
                  Every batch of dry treats is tested in certified microbiology labs to confirm a 100% pathogen-free status before custom clearance. We provide official Health Certificates, Certificates of Analysis, and sanitization declarations with every single invoice.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-white text-lg">Absolute Physical Screening</h3>
                <p className="leading-relaxed">
                  We use advanced double-aperture conveyor metal detectors on packing tables to screen for metal shavings. All finished cartons are shrink-wrapped and loaded inside sanitary, deodorized marine containers.
                </p>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="text-center pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Need Sourcing Documentation or Certificates?
            </h3>
            <Link 
              href="/contactus"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-[14.5px] font-bold px-8 py-3.5 rounded-lg shadow-md transition-colors"
            >
              <span>Request Sourcing Compliance Packet</span>
              <FaArrowRight className="text-[11px]" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
