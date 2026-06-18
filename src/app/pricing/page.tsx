"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

const plans = [
  {
    key: "basic",
    name: "Basic",
    price: 30,
    desc: "Perfect for small retailers starting out.",
    color: "#2563eb",
    badgeBg: "bg-blue-100",
    badgeText: "text-blue-700",
    btnClass: "bg-blue-600 hover:bg-blue-700 text-white",
    features: [
      { text: "Access to Standard Catalog", included: true },
      { text: "Basic Support (Email)", included: true },
      { text: "Standard Delivery Times", included: true },
      { text: "No Dedicated Account Manager", included: false },
      { text: "No Custom Packaging", included: false },
    ],
  },
  {
    key: "standard",
    name: "Standard",
    price: 50,
    desc: "Ideal for growing businesses.",
    color: "#0d6efd",
    popular: true,
    badgeBg: "bg-indigo-100",
    badgeText: "text-indigo-700",
    btnClass: "bg-indigo-600 hover:bg-indigo-700 text-white",
    features: [
      { text: "Full Catalog Access", included: true },
      { text: "Priority Support (Email & Chat)", included: true },
      { text: "Faster Delivery Options", included: true },
      { text: "Monthly Market Insights", included: true },
      { text: "No Dedicated Account Manager", included: false },
    ],
  },
  {
    key: "premium",
    name: "Premium",
    price: 100,
    desc: "For large distributors & importers.",
    color: "#d4a373",
    badgeBg: "bg-yellow-100",
    badgeText: "text-yellow-700",
    btnClass: "bg-yellow-500 hover:bg-yellow-600 text-white",
    features: [
      { text: "Full Catalog + Premium Cuts", included: true },
      { text: "24/7 Dedicated Support", included: true },
      { text: "Express Global Shipping", included: true },
      { text: "Dedicated Account Manager", included: true },
      { text: "Custom Private Labeling", included: true },
    ],
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSelectPlan = (planKey: string) => {
    if (!user) {
      toast.error("Please login or sign up to select a plan.");
      router.push("/login");
      return;
    }
    router.push(`/checkout?plan=${planKey}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      {/* Header */}
      <div className="text-center mb-14">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-block bg-red-100 text-red-700 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
        >
          Transparent Pricing
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl lg:text-5xl font-black text-gray-900 mb-4"
        >
          Choose Your Plan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 max-w-xl mx-auto text-lg"
        >
          Whether you&apos;re a small retailer or a large distributor, we have flexible options to scale with you.
        </motion.p>
      </div>

      {/* Plan Cards */}
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan, idx) => (
          <motion.div
            key={plan.key}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.12 }}
            className={`relative bg-white rounded-2xl border-2 shadow-lg flex flex-col transition-transform hover:-translate-y-2 hover:shadow-2xl duration-300 ${
              plan.popular ? "border-indigo-500 scale-105 z-10" : "border-gray-100"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-gradient-to-r from-amber-400 to-red-500 text-white text-xs font-black px-5 py-1.5 rounded-full shadow-lg uppercase tracking-widest">
                  Most Popular
                </span>
              </div>
            )}

            {/* Card Header */}
            <div className={`px-8 pt-10 pb-6 rounded-t-2xl ${plan.popular ? "bg-indigo-600" : "bg-white"}`}>
              <h2 className={`text-xl font-black mb-2 ${plan.popular ? "text-white" : "text-gray-900"}`} style={!plan.popular ? { color: plan.color } : {}}>
                {plan.name}
              </h2>
              <div className="flex items-end gap-1 mb-2">
                <span className={`text-5xl font-black ${plan.popular ? "text-white" : "text-gray-900"}`}>${plan.price}</span>
                <span className={`text-base mb-2 ${plan.popular ? "text-indigo-200" : "text-gray-400"}`}>/mo</span>
              </div>
              <p className={`text-sm ${plan.popular ? "text-indigo-200" : "text-gray-500"}`}>{plan.desc}</p>
            </div>

            {/* Features */}
            <div className="px-8 py-6 flex-1">
              <ul className="space-y-3">
                {plan.features.map((f) => (
                  <li key={f.text} className={`flex items-center gap-3 text-sm ${f.included ? "text-gray-700" : "text-gray-400"}`}>
                    {f.included ? (
                      <span className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 12 12" className="w-3 h-3 text-green-600" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="2,6 5,9 10,3" />
                        </svg>
                      </span>
                    ) : (
                      <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                        <svg viewBox="0 0 12 12" className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="3" y1="3" x2="9" y2="9" />
                          <line x1="9" y1="3" x2="3" y2="9" />
                        </svg>
                      </span>
                    )}
                    <span className={f.included ? "" : "line-through"}>{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="px-8 pb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelectPlan(plan.key)}
                id={`pricing-btn-${plan.key}`}
                className={`w-full py-3.5 rounded-xl font-black text-sm transition-all shadow-md ${plan.btnClass}`}
              >
                Get {plan.name} Plan
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Custom Quote Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-16 max-w-3xl mx-auto bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 text-center text-white"
      >
        <h3 className="text-2xl font-black mb-2">Need a Custom Quote for Bulk Orders?</h3>
        <p className="text-gray-400 mb-6">We offer highly competitive rates for container loads and wholesale imports.</p>
        <Link
          href="/contactus"
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-black px-8 py-3.5 rounded-xl transition-colors"
        >
          Contact Us for a Custom Quote
        </Link>
      </motion.div>
    </div>
  );
}
