// src/components/layout/RouteGuard.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaLock, FaCheckCircle, FaChevronRight } from "react-icons/fa";

interface RouteGuardProps {
  children: React.ReactNode;
}

export default function RouteGuard({ children }: RouteGuardProps) {
  const [subscribed, setSubscribed] = useState<boolean | null>(null);

  useEffect(() => {
    const checkSubscription = () => {
      try {
        const stored = localStorage.getItem("petfoodbuffen_subscribed");
        setSubscribed(stored === "true");
      } catch (e) {
        setSubscribed(false);
      }
    };
    checkSubscription();
    // Check every second to respond immediately when user subscribes
    const interval = setInterval(checkSubscription, 1000);
    return () => clearInterval(interval);
  }, []);

  // Loading state during hydrations
  if (subscribed === null) {
    return (
      <div className="w-full min-h-[400px] flex items-center justify-center bg-gray-50 text-primary font-bold">
        Verifying B2B Credentials...
      </div>
    );
  }

  // Active Subscriber: render contents perfectly
  if (subscribed) {
    return <>{children}</>;
  }

  // Not Subscribed: render gorgeous lock screen
  return (
    <div className="w-full bg-gray-50 py-16 px-4 md:px-8 min-h-[600px] flex items-center justify-center select-none">
      <div className="max-w-xl w-full bg-white border border-gray-150 rounded-3xl p-8 md:p-12 shadow-lg text-center relative overflow-hidden">
        
        {/* Decorative corner tag */}
        <div className="absolute top-0 right-0 bg-accent text-white text-[10px] font-black tracking-widest px-5 py-1.5 rounded-bl-xl uppercase flex items-center gap-1">
          <FaLock className="text-[8px]" /> Locked Area
        </div>

        {/* Big green padlock */}
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-primary flex items-center justify-center mx-auto mb-6 text-2xl shadow-sm border border-emerald-100/50 animate-pulse">
          <FaLock />
        </div>

        <div className="space-y-3 mb-8">
          <span className="text-[11px] font-black tracking-[0.2em] text-primary uppercase">RESTRICTED SERVICE</span>
          <h2 className="text-2xl md:text-3xl font-black uppercase text-gray-900 tracking-tight leading-tight">
            SUBSCRIBER ACCESS REQUIRED
          </h2>
          <p className="text-gray-500 font-medium text-[13px] leading-relaxed max-w-sm mx-auto">
            This premium B2B catalog and online dispatch system is restricted to registered partners with active premium site plans.
          </p>
        </div>

        {/* Benefits list */}
        <div className="bg-gray-50 border border-gray-150 rounded-2xl p-5 mb-8 text-left space-y-2.5">
          <span className="text-[11px] font-black text-gray-900 tracking-wider block uppercase mb-1">UNLOCKED WITH PREMIUM PLANS:</span>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-gray-600">
            <FaCheckCircle className="text-primary" /> Complete export commodity price logs
          </div>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-gray-600">
            <FaCheckCircle className="text-primary" /> Direct online e-commerce checkout & split-pallet reservations
          </div>
          <div className="flex items-center gap-2.5 text-[12px] font-semibold text-gray-600">
            <FaCheckCircle className="text-primary" /> Full custom certificates and health declarations
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            href="/contactus"
            className="h-12 bg-primary hover:bg-primary-hover text-white rounded-full px-8 text-[13px] font-bold shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Contact to Register <FaChevronRight className="text-[10px]" />
          </Link>
          <Link 
            href="/"
            className="h-12 border border-gray-200 hover:border-primary text-gray-600 hover:text-black rounded-full px-8 text-[13px] font-bold flex items-center justify-center transition-colors"
          >
            Return Home
          </Link>
        </div>

      </div>
    </div>
  );
}
