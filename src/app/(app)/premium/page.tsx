"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, Star, Camera, BookOpen, BarChart2, Sparkles } from "lucide-react";

const FREE_FEATURES = [
  "Personalized AM & PM routine",
  "Age-adaptive recommendations",
  "Skin concern journal",
  "Routine update when concerns change",
  "Morning & night reminders",
  "Basic product catalog (3 picks)",
];

const PREMIUM_FEATURES = [
  { icon: Camera, label: "AI photo skin analysis" },
  { icon: Sparkles, label: "Full product catalog (20+ picks)" },
  { icon: BookOpen, label: "Ingredient explainer for every product" },
  { icon: BarChart2, label: "Progress tracking charts" },
  { icon: Star, label: "Priority support" },
];

export default function PremiumPage() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setLoading(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="gradient-bg rounded-3xl p-8 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-8 -translate-y-8" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Star size={16} />
            Premium
          </div>
          <h1 className="text-4xl font-heading font-bold mb-3">
            Level up your glow
          </h1>
          <p className="text-lg opacity-85 mb-2">
            Everything in the free plan, plus powerful extras.
          </p>
          <div className="text-5xl font-heading font-bold mt-4">
            $4.99
            <span className="text-xl font-body font-normal opacity-75">/month</span>
          </div>
        </div>
      </div>

      {/* Premium features */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-heading font-bold text-[#1A1A2E] mb-5">
          What you unlock ✨
        </h2>
        <div className="space-y-4">
          {PREMIUM_FEATURES.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#FFE4EC] flex items-center justify-center flex-shrink-0">
                <Icon size={18} className="text-[#FF3D7F]" />
              </div>
              <p className="font-semibold text-[#1A1A2E]">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Comparison */}
      <div className="glass-card p-6">
        <h2 className="text-xl font-heading font-bold text-[#1A1A2E] mb-5">
          Already included free 🎁
        </h2>
        <div className="space-y-3">
          {FREE_FEATURES.map((f) => (
            <div key={f} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-[#FFE4EC] flex items-center justify-center flex-shrink-0">
                <Check size={12} className="text-[#FF3D7F]" />
              </div>
              <p className="text-gray-600">{f}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={handleCheckout}
        disabled={loading}
        className="w-full gradient-bg text-white font-bold text-lg py-5 rounded-full hover:opacity-90 transition shadow-lg shadow-pink-200 disabled:opacity-60"
      >
        {loading ? "Loading…" : "Start 7-Day Free Trial"}
      </button>
      <p className="text-center text-sm text-gray-400">
        Cancel anytime. No commitment.
      </p>

      {/* Testimonial */}
      <div className="bg-[#FFF0F5] border border-[#f9c6d8] rounded-2xl p-5 text-center">
        <p className="text-3xl mb-3">💎</p>
        <p className="text-gray-700 italic mb-3">
          &ldquo;The AI photo analysis told me I had dehydrated skin, not dry skin. Complete game changer for my routine.&rdquo;
        </p>
        <p className="text-sm font-bold text-[#FF3D7F]">— Priya, 26, Premium member</p>
      </div>

      <Link
        href="/dashboard"
        className="block text-center text-sm text-gray-400 hover:text-[#FF3D7F] transition"
      >
        Maybe later, back to dashboard →
      </Link>
    </div>
  );
}
