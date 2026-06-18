"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";
import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { FaCreditCard, FaLock, FaCalendarAlt, FaShieldAlt } from "react-icons/fa";
import Link from "next/link";

const plans: Record<string, { name: string; price: number; color: string; features: string[] }> = {
  basic: {
    name: "Basic",
    price: 30,
    color: "#2563eb",
    features: ["Access to Standard Catalog", "Basic Support (Email)", "Standard Delivery Times"],
  },
  standard: {
    name: "Standard",
    price: 50,
    color: "#0d6efd",
    features: ["Full Catalog Access", "Priority Support (Email & Chat)", "Faster Delivery Options", "Monthly Market Insights"],
  },
  premium: {
    name: "Premium",
    price: 100,
    color: "#d4a373",
    features: ["Full Catalog + Premium Cuts", "24/7 Dedicated Support", "Express Global Shipping", "Dedicated Account Manager", "Custom Private Labeling"],
  },
};

function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const planKey = (searchParams.get("plan") || "basic").toLowerCase();
  const plan = plans[planKey] || plans.basic;

  const [cardData, setCardData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (e.target.name === "cardNumber") val = val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
    if (e.target.name === "expiry") val = val.replace(/\D/g, "").slice(0, 4).replace(/^(\d{2})(\d)/, "$1/$2");
    if (e.target.name === "cvv") val = val.replace(/\D/g, "").slice(0, 4);
    setCardData({ ...cardData, [e.target.name]: val });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please login to purchase a plan.");
      router.push("/login");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planName: plan.name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Checkout failed");
      toast.success(`🎉 Successfully subscribed to ${plan.name} plan!`);
      router.push("/");
    } catch (err: any) {
      toast.error(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl grid lg:grid-cols-5 gap-6"
      >
        {/* Order Summary */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-white">
          <h2 className="text-xl font-black mb-6 text-white">Order Summary</h2>
          <div className="bg-white/10 rounded-xl p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="font-black text-2xl" style={{ color: plan.color }}>{plan.name}</span>
              <span className="text-3xl font-black text-white">${plan.price}<span className="text-sm text-gray-300 font-normal">/mo</span></span>
            </div>
            <ul className="space-y-2">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-gray-200">
                  <span className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-300">
              <span>Subtotal</span><span>${plan.price}.00</span>
            </div>
            <div className="flex justify-between text-sm text-gray-300">
              <span>Tax</span><span>$0.00</span>
            </div>
            <div className="flex justify-between font-black text-white text-lg pt-2 border-t border-white/10">
              <span>Total</span><span>${plan.price}.00</span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 text-xs text-gray-400">
            <FaShieldAlt className="text-green-400" />
            <span>Test mode — no real charges will occur.</span>
          </div>
          <div className="mt-3">
            <Link href="/pricing" className="text-xs text-red-400 hover:text-red-300 underline">← Change Plan</Link>
          </div>
        </div>

        {/* Payment Form */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-red-600 to-red-700 px-8 pt-8 pb-6">
            <div className="flex items-center gap-3">
              <FaCreditCard className="text-white text-2xl" />
              <div>
                <h1 className="text-xl font-black text-white">Payment Details</h1>
                <p className="text-red-100 text-xs">This is a test environment — use any card number</p>
              </div>
            </div>
          </div>
          <div className="px-8 py-7">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Card Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Cardholder Name</label>
                <input
                  type="text"
                  name="cardName"
                  id="checkout-cardname"
                  value={cardData.cardName}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50"
                />
              </div>

              {/* Card Number */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Card Number</label>
                <div className="relative">
                  <FaCreditCard className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                  <input
                    type="text"
                    name="cardNumber"
                    id="checkout-cardnumber"
                    value={cardData.cardNumber}
                    onChange={handleChange}
                    required
                    placeholder="4242 4242 4242 4242"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50 font-mono"
                  />
                </div>
              </div>

              {/* Expiry & CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Expiry Date</label>
                  <div className="relative">
                    <FaCalendarAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                      type="text"
                      name="expiry"
                      id="checkout-expiry"
                      value={cardData.expiry}
                      onChange={handleChange}
                      required
                      placeholder="MM/YY"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50 font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">CVV</label>
                  <div className="relative">
                    <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                    <input
                      type="text"
                      name="cvv"
                      id="checkout-cvv"
                      value={cardData.cvv}
                      onChange={handleChange}
                      required
                      placeholder="•••"
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-gray-50 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Test Cards Note */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-xs text-yellow-800">
                <strong>Test Card:</strong> 4242 4242 4242 4242 | Expiry: 12/26 | CVV: 123
              </div>

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-black rounded-xl text-sm shadow-lg hover:from-red-700 hover:to-red-800 transition-all disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : `Pay $${plan.price}.00 — Subscribe to ${plan.name}`}
              </motion.button>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                <FaLock className="text-green-500" />
                <span>Secured & Encrypted — Test Environment</span>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}
