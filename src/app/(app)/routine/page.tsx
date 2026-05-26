"use client";
import { useEffect, useState, useCallback, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { UserProfile, Product, ProductTier } from "@/types";
import { loadProfile, loadCompleted, toggleCompleted } from "@/lib/storage";
import { buildRoutine } from "@/lib/recommendation-engine";
import { ProductCard } from "@/components/ui/ProductCard";
import { clsx } from "clsx";

function RoutineContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<"am" | "pm">(
    searchParams.get("tab") === "pm" ? "pm" : "am"
  );
  const [tier, setTier] = useState<ProductTier>("budget");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [routine, setRoutine] = useState<{
    am: { budget: Product[]; premium: Product[] };
    pm: { budget: Product[]; premium: Product[] };
  } | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const refreshCompleted = useCallback(() => {
    setCompleted(loadCompleted(today));
  }, [today]);

  useEffect(() => {
    const p = loadProfile();
    if (!p) { router.push("/quiz"); return; }
    setProfile(p);
    setRoutine(buildRoutine(p.age, p.skinTypes, p.concerns));
    refreshCompleted();
  }, [router, refreshCompleted]);

  const handleToggle = (productId: string) => {
    setCompleted(toggleCompleted(today, productId));
  };

  const currentProducts: Product[] = routine?.[tab][tier] ?? [];
  const doneCount = currentProducts.filter((p) => completed.includes(p.id)).length;
  const progress = currentProducts.length > 0 ? doneCount / currentProducts.length : 0;

  if (!profile || !routine) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-4xl animate-spin">✨</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-heading font-bold text-[#1A1A2E]">Your Routine</h1>
        <p className="text-gray-500 mt-1">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* AM / PM toggle */}
      <div className="flex bg-[#FFF0F5] rounded-2xl p-1.5">
        {(["am", "pm"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              "flex-1 py-3 rounded-xl font-bold text-base transition-all duration-200",
              tab === t ? "bg-[#FF3D7F] text-white shadow-md shadow-pink-200" : "text-gray-500 hover:text-[#FF3D7F]"
            )}
          >
            {t === "am" ? "☀️ Morning" : "🌙 Night"}
          </button>
        ))}
      </div>

      {/* Budget / Premium tier toggle */}
      <div className="flex items-center gap-2 bg-[#FFF0F5] rounded-2xl p-1.5">
        <button
          onClick={() => setTier("budget")}
          className={clsx(
            "flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200",
            tier === "budget" ? "bg-white text-[#FF3D7F] shadow-sm" : "text-gray-400 hover:text-[#FF3D7F]"
          )}
        >
          💰 Cost-Effective
        </button>
        <button
          onClick={() => setTier("premium")}
          className={clsx(
            "flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-200",
            tier === "premium" ? "bg-white text-[#FF3D7F] shadow-sm" : "text-gray-400 hover:text-[#FF3D7F]"
          )}
        >
          ✨ Premium
        </button>
      </div>

      {/* Tier description */}
      <p className="text-sm text-gray-500 px-1">
        {tier === "budget"
          ? "Effective drugstore & mid-range picks that actually deliver results."
          : "Luxury formulas with advanced ingredients for next-level results."}
      </p>

      {/* Progress bar */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-[#1A1A2E]">
            {doneCount} of {currentProducts.length} done
          </p>
          {progress === 1 && currentProducts.length > 0 && (
            <span className="text-green-600 font-bold text-sm">All done! 🎉</span>
          )}
        </div>
        <div className="h-3 bg-[#FFE4EC] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-[#FF3D7F] to-[#FF7043] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Routine steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${tab}-${tier}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25 }}
          className="space-y-5"
        >
          {currentProducts.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <p className="text-4xl mb-3">🌸</p>
              <p className="font-semibold">No products found for this combination.</p>
              <p className="text-sm mt-1">Try a different tier or retake the quiz.</p>
            </div>
          ) : (
            currentProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.07 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#FF3D7F] to-[#FF7043] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    {product.step}
                  </p>
                </div>
                <ProductCard
                  product={product}
                  onComplete={() => handleToggle(product.id)}
                  completed={completed.includes(product.id)}
                />
              </motion.div>
            ))
          )}
        </motion.div>
      </AnimatePresence>

      {/* Pro tip */}
      <div className="bg-gradient-to-r from-[#FFE4EC] to-[#FFF0F5] rounded-2xl p-5 text-sm text-gray-600">
        <p className="font-bold text-[#1A1A2E] mb-1">💡 Pro Tip</p>
        <p>
          {tab === "am"
            ? "Always apply SPF as your very last step — even on cloudy days. It's the single most effective anti-aging product."
            : "Apply products thinnest to thickest. Give each layer 30–60 seconds to absorb before the next."}
        </p>
      </div>
    </div>
  );
}

export default function RoutinePage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64"><div className="text-4xl animate-spin">✨</div></div>}>
      <RoutineContent />
    </Suspense>
  );
}
