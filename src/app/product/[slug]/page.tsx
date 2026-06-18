"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const router = useRouter();
  const [isSubscribed, setIsSubscribed] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  // Decode slug to make a readable title
  const rawTitle = params.slug.replace(/-/g, ' ');
  // Title case
  const productTitle = rawTitle.replace(/\w\S*/g, (txt) => {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });

  useEffect(() => {
    // Check subscription status from localStorage
    const status = localStorage.getItem('petfoodbuffen_subscribed');
    setIsSubscribed(status === 'true');
    setLoading(false);
  }, []);

  const handleSubscribe = () => {
    localStorage.setItem('petfoodbuffen_subscribed', 'true');
    setIsSubscribed(true);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Font Awesome */}
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200 py-3">
        <div className="container mx-auto px-4">
          <nav className="text-[13px] text-gray-500 font-medium">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/category/dog-food" className="hover:text-primary transition-colors">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800">{productTitle}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative min-h-[500px]">
          
          {/* CONTENT PAYWALL / SUBSCRIPTION LOCK */}
          {!isSubscribed ? (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6">
              {/* Blurred Background effect element */}
              <div className="absolute inset-0 bg-white/60 backdrop-blur-md z-0"></div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 bg-white shadow-2xl rounded-2xl p-8 max-w-md w-full text-center border border-gray-100"
              >
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-5">
                  <i className="fas fa-lock text-2xl"></i>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">Premium Content Locked</h2>
                <p className="text-gray-600 mb-8 text-[15px] leading-relaxed">
                  The detailed specifications, wholesale pricing, and high-resolution images for <strong>{productTitle}</strong> are reserved for authenticated members.
                </p>
                <button 
                  onClick={handleSubscribe}
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-red-500/30 transition-all transform hover:scale-[1.02]"
                >
                  Unlock Premium Access
                </button>
                <p className="mt-5 text-xs text-gray-400">
                  By unlocking, you agree to our terms and conditions.
                </p>
              </motion.div>
            </div>
          ) : null}

          {/* ACTUAL PRODUCT CONTENT (Blurred if not subscribed) */}
          <div className={`p-6 lg:p-10 ${!isSubscribed ? 'filter blur-sm select-none opacity-40' : ''}`}>
            <div className="flex flex-col lg:flex-row gap-10">
              
              {/* Product Image Section */}
              <div className="w-full lg:w-1/2">
                <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden relative border border-gray-200 flex items-center justify-center group">
                  <div className="text-gray-300 text-9xl group-hover:scale-110 transition-transform duration-500">
                    <i className="fas fa-box-open"></i>
                  </div>
                  <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    In Stock
                  </div>
                </div>
                <div className="flex gap-4 mt-4">
                  <div className="w-1/4 aspect-square bg-gray-100 rounded-lg border border-gray-200"></div>
                  <div className="w-1/4 aspect-square bg-gray-100 rounded-lg border border-gray-200"></div>
                  <div className="w-1/4 aspect-square bg-gray-100 rounded-lg border border-gray-200"></div>
                </div>
              </div>

              {/* Product Info Section */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <h1 className="text-3xl lg:text-4xl font-black text-gray-900 mb-2">{productTitle}</h1>
                <p className="text-sm text-gray-500 mb-6 font-medium">SKU: PB-{params.slug.substring(0, 5).toUpperCase()}-2026</p>
                
                <div className="mb-6">
                  <span className="text-3xl font-bold text-red-600">Available on Request</span>
                  <span className="text-gray-500 block text-sm mt-1">Wholesale / Container Load Pricing</span>
                </div>

                <p className="text-gray-600 mb-8 leading-relaxed">
                  Premium export quality <strong>{productTitle}</strong> processed under strict international food safety standards. We guarantee the highest quality standards, perfectly blast-frozen to lock in nutrition and flavor. Suitable for global import.
                </p>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-gray-700">
                    <i className="fas fa-check-circle text-green-500 w-5"></i>
                    <span>100% Quality Assured</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <i className="fas fa-snowflake text-blue-500 w-5"></i>
                    <span>Blast Frozen Technology</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-700">
                    <i className="fas fa-ship text-gray-500 w-5"></i>
                    <span>Global Export Ready</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                  <a 
                    href={`https://wa.me/?text=I%20am%20interested%20in%20bulk%20purchasing%20${productTitle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#128C7E] text-white text-center font-bold py-3.5 px-6 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <i className="fab fa-whatsapp text-lg"></i>
                    Inquire on WhatsApp
                  </a>
                  <Link 
                    href="/contactus"
                    className="flex-1 bg-gray-900 hover:bg-gray-800 text-white text-center font-bold py-3.5 px-6 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-envelope text-lg"></i>
                    Contact Sales
                  </Link>
                </div>

              </div>
            </div>

            {/* Specifications Tabs */}
            <div className="mt-16 border-t border-gray-100 pt-10">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Product Specifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                <div className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 font-medium">Origin</span>
                  <span className="text-gray-900 font-bold">India</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 font-medium">Processing</span>
                  <span className="text-gray-900 font-bold">Blast Frozen / Cleaned</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 font-medium">Packaging</span>
                  <span className="text-gray-900 font-bold">10kg / 20kg Cartons</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-3">
                  <span className="text-gray-500 font-medium">Minimum Order</span>
                  <span className="text-gray-900 font-bold">1x 20ft Container</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
