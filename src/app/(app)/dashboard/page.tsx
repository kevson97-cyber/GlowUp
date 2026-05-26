"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { UserProfile, Product } from "@/types";
import { loadProfile } from "@/lib/storage";
import { buildRoutine } from "@/lib/recommendation-engine";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";
import { Sparkles, BookOpen, Star } from "lucide-react";

const CONCERN_LABELS: Record<string, string> = {
  acne: "Acne & Breakouts",
  hyperpigmentation: "Dark Spots",
  anti_aging: "Anti-Aging",
  redness: "Redness",
  dryness: "Dryness",
};

const CONCERN_EMOJIS: Record<string, string> = {
  acne: "🔴",
  hyperpigmentation: "⚫",
  anti_aging: "⏳",
  redness: "🌹",
  dryness: "💧",
};

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [amPreview, setAmPreview] = useState<Product[]>([]);
  const [pmPreview, setPmPreview] = useState<Product[]>([]);

  useEffect(() => {
    const p = loadProfile();
    if (!p) { router.push("/quiz"); return; }
    setProfile(p);
    const routine = buildRoutine(p.age, p.skinTypes, p.concerns);
    setAmPreview(routine.am.budget.slice(0, 3));
    setPmPreview(routine.pm.budget.slice(0, 3));
  }, [router]);

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-4xl animate-spin">✨</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Greeting hero */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="gradient-bg rounded-3xl p-7 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
        <p className="text-lg opacity-90">{greeting()},</p>
        <h1 className="text-4xl font-heading font-bold mt-1">{profile.name} 🌸</h1>
        <p className="text-base opacity-80 mt-2 mb-5">Here&apos;s your personalized glow plan.</p>
        <Link
          href="/routine"
          className="inline-flex items-center gap-2 bg-white text-[#FF3D7F] font-bold px-5 py-2.5 rounded-full hover:scale-105 transition-transform text-sm"
        >
          <Sparkles size={16} />
          View Full Routine
        </Link>
      </motion.div>

      {/* Skin profile card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-heading font-bold text-[#1A1A2E] mb-4">Your Skin Profile</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#FFE4EC] rounded-2xl p-4">
            <p className="text-xs font-semibold text-[#FF3D7F] uppercase tracking-wider mb-1">Age</p>
            <p className="text-2xl font-heading font-bold text-[#1A1A2E]">{profile.age}</p>
          </div>
          <div className="bg-[#FFE4EC] rounded-2xl p-4">
            <p className="text-xs font-semibold text-[#FF3D7F] uppercase tracking-wider mb-1">Skin Types</p>
            <p className="text-base font-heading font-bold text-[#1A1A2E] capitalize leading-tight">
              {profile.skinTypes.join(", ")}
            </p>
          </div>
        </div>
        <div className="mt-3">
          <p className="text-xs font-semibold text-[#FF3D7F] uppercase tracking-wider mb-2">Concerns</p>
          <div className="flex flex-wrap gap-2">
            {profile.concerns.map((c) => (
              <span
                key={c}
                className="inline-flex items-center gap-1.5 bg-[#FFF0F5] border border-[#f9c6d8] px-3 py-1.5 rounded-full text-sm font-medium text-[#1A1A2E]"
              >
                <span>{CONCERN_EMOJIS[c]}</span>
                {CONCERN_LABELS[c]}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* AM Routine preview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-heading font-bold text-[#1A1A2E]">☀️ Morning Routine</h2>
            <p className="text-sm text-gray-500">{amPreview.length} steps shown</p>
          </div>
          <Link href="/routine?tab=am"><Button variant="ghost" size="sm">See all</Button></Link>
        </div>
        <div className="space-y-3">
          {amPreview.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </motion.section>

      {/* PM Routine preview */}
      <motion.section
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-heading font-bold text-[#1A1A2E]">🌙 Night Routine</h2>
            <p className="text-sm text-gray-500">{pmPreview.length} steps shown</p>
          </div>
          <Link href="/routine?tab=pm"><Button variant="ghost" size="sm">See all</Button></Link>
        </div>
        <div className="space-y-3">
          {pmPreview.map((p) => <ProductCard key={p.id} product={p} compact />)}
        </div>
      </motion.section>

      {/* Action cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
        className="grid grid-cols-2 gap-4"
      >
        <Link href="/journal">
          <div className="pink-card p-5 hover:shadow-lg hover:shadow-pink-100 transition-all hover:-translate-y-1">
            <BookOpen size={24} className="text-[#FF3D7F] mb-3" />
            <h3 className="font-heading font-bold text-[#1A1A2E]">Log Concern</h3>
            <p className="text-xs text-gray-500 mt-1">Update your routine</p>
          </div>
        </Link>
        <Link href="/premium">
          <div className="bg-gradient-to-br from-[#FF3D7F] to-[#FFB347] p-5 rounded-[20px] text-white hover:shadow-lg hover:shadow-pink-200 transition-all hover:-translate-y-1">
            <Star size={24} className="mb-3" />
            <h3 className="font-heading font-bold">Go Premium</h3>
            <p className="text-xs opacity-80 mt-1">Unlock AI analysis</p>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}
