// src/app/private-label/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { FaArrowRight, FaBoxes, FaTags, FaStore, FaPenNib } from "react-icons/fa";

const steps = [
  {
    title: "1. Brand Identity & Design Support",
    desc: "Our graphics team helps you refine stand-up pouch artwork, layout ingredients lists in compliance with AAFCO/FDA guidelines, and prepare production-ready vector files.",
    icon: FaPenNib
  },
  {
    title: "2. Premium Packaging Material Selection",
    desc: "Choose from matte-finish stand-up zipper pouches, recyclable craft paper bags, custom-printed header cards, or clear vacuum-sealed wraps to fit your brand identity.",
    icon: FaBoxes
  },
  {
    title: "3. Barcoding & Labeling Compliance",
    desc: "We print and apply GS1 barcodes, UPC/EAN labels, and FNSKU labels directly on individual packages on our automated packaging tables, preventing warehouse inventory mixups.",
    icon: FaTags
  },
  {
    title: "4. Amazon FBA Logistics Ready",
    desc: "We pack products inside durable, double-walled master cartons under Amazon's maximum size and weight thresholds. We apply FBA box labels and ship directly to FBA centers.",
    icon: FaStore
  }
];

export default function PrivateLabel() {
  return (
    <div className="w-full">
      
      {/* Banner Header */}
      <section className="bg-gradient-to-r from-emerald-950 to-primary py-16 md:py-20 text-white select-none relative">
        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase">
            Private Label Solutions
          </h1>
          <div className="h-[2px] bg-accent w-12 mx-auto"></div>
          <p className="text-[15px] md:text-[17px] text-gray-200 max-w-2xl mx-auto">
            Bring your own brand of premium dog chews and pet treats to market with our end-to-end manufacturing, packaging, and FBA solutions.
          </p>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl space-y-20">
          
          {/* Introduction block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase underline-accent">
                B2B Brand Manufacturing
              </h2>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                At Petfoodbuffen, we take the complexity out of pet food sourcing. If you are an established brand, an online seller, or an Amazon marketplace merchant looking to expand your organic treats portfolio, our comprehensive private labeling services are designed for you.
              </p>
              <p className="text-[15.5px] text-gray-600 leading-relaxed font-medium">
                We handle the entire production pipeline—from raw material processing and convection slow-dehydration to packaging design, barcodes, master cartoning, and sanitary shipping. You focus on marketing and brand scaling; we manage the biosecurity and supply logistics.
              </p>
            </div>
            
            <div className="lg:col-span-5 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-8 space-y-4">
              <h3 className="text-[18px] font-black text-primary uppercase">
                Custom Product Sizing
              </h3>
              <p className="text-[14px] text-gray-600 leading-relaxed font-medium">
                We customize treats according to your target dog breeds and sales packages:
              </p>
              <ul className="space-y-2 text-[14.5px] text-gray-700 font-medium">
                <li>• Bully sticks: 4", 6", 12" cuts (Standard, Thick, Jumbo)</li>
                <li>• Yak Milk Chews: Small, Medium, Large, Giant blocks</li>
                <li>• Dehydrated tendons: custom cuts, weights, and packs</li>
                <li>• Mixed recipe treats and functional dog chews</li>
              </ul>
            </div>
          </div>

          {/* Workflow Steps */}
          <div className="space-y-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl md:text-3xl font-black text-gray-900 uppercase">
                Our Private Label Pipeline
              </h2>
              <div className="h-[2px] bg-accent w-10 mx-auto"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {steps.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-100 p-6.5 rounded-xl flex gap-4 hover:shadow-sm transition-shadow">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="text-[18px]" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-[16.5px] font-bold text-gray-900">
                        {step.title}
                      </h3>
                      <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* FBA Compliance statement */}
          <div className="bg-emerald-950 text-white rounded-2xl p-8 md:p-12 space-y-6 select-none relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full filter blur-2xl"></div>
            <h2 className="text-2xl font-black uppercase text-emerald-300">
              Hassle-Free Amazon FBA Shipments
            </h2>
            <p className="text-[15.5px] text-gray-200 leading-relaxed font-medium">
              We specialize in navigating Amazon's rigid warehouse policies. Our packaging teams verify that box weights are kept below 50 lbs, apply FNSKU barcodes directly to the retail pouch, and add FBA shipping labels to double-walled, heavy-duty master boxes. We arrange customs clearances and shipping, delivering inventory right to designated FBA fulfillment centers in the US, UK, and Germany.
            </p>
          </div>

          {/* Call to action */}
          <div className="text-center pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              Ready to Launch Your Premium Brand?
            </h3>
            <Link 
              href="/contactus"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-hover text-white text-[14.5px] font-bold px-8 py-3.5 rounded-lg shadow-md transition-colors"
            >
              <span>Request Private Label Catalog & Pricing</span>
              <FaArrowRight className="text-[11px]" />
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
