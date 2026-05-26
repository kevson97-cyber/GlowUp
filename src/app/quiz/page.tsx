"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { SkinType, Concern, UserProfile } from "@/types";
import { saveProfile } from "@/lib/storage";
import { getAgeGroup } from "@/lib/recommendation-engine";
import { clsx } from "clsx";

const SKIN_TYPES: { value: SkinType; label: string; emoji: string; desc: string }[] = [
  { value: "oily",        label: "Oily",        emoji: "✨", desc: "Shiny by midday, enlarged pores" },
  { value: "dry",         label: "Dry",         emoji: "🌵", desc: "Tight, flaky, or rough patches" },
  { value: "combination", label: "Combination", emoji: "🌗", desc: "Oily T-zone, dry cheeks" },
  { value: "normal",      label: "Normal",      emoji: "🌸", desc: "Balanced, minimal issues" },
  { value: "sensitive",   label: "Sensitive",   emoji: "🌹", desc: "Reacts easily, prone to redness" },
];

const CONCERNS: { value: Concern; label: string; emoji: string }[] = [
  { value: "acne",              label: "Acne & Breakouts",        emoji: "🔴" },
  { value: "hyperpigmentation", label: "Dark Spots & Uneven Tone", emoji: "⚫" },
  { value: "anti_aging",        label: "Fine Lines & Anti-Aging",  emoji: "⏳" },
  { value: "redness",           label: "Redness & Sensitivity",    emoji: "🌹" },
  { value: "dryness",           label: "Dryness & Dehydration",    emoji: "💧" },
];

const CONCERN_LABELS: Record<Concern, string> = {
  acne: "Acne",
  hyperpigmentation: "Dark spots",
  anti_aging: "Anti-aging",
  redness: "Redness",
  dryness: "Dryness",
};

function getAgeLabel(age: number): string {
  if (age < 18) return "🌱 Teen — gentle, protective routine";
  if (age < 25) return "🌸 Young adult — prevention & glow";
  if (age < 35) return "✨ Adult — brightening & early anti-aging";
  return "💎 Mature — advanced care & nourishment";
}

function toggle<T>(prev: T[], item: T): T[] {
  return prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item];
}

const TOTAL_STEPS = 4;

const variants = {
  enter: { opacity: 0, x: 60 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -60 },
};

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [age, setAge] = useState(22);
  const [skinTypes, setSkinTypes] = useState<SkinType[]>([]);
  const [concerns, setConcerns] = useState<Concern[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const canNext = (): boolean => {
    if (step === 0) return age >= 13 && age <= 80;
    if (step === 1) return skinTypes.length > 0;
    if (step === 2) return concerns.length > 0;
    if (step === 3) return name.trim().length > 0;
    return false;
  };

  const handleFinish = () => {
    if (skinTypes.length === 0 || concerns.length === 0 || !name.trim()) return;
    setLoading(true);
    const profile: UserProfile = {
      name: name.trim(),
      birthdate: `${new Date().getFullYear() - age}-01-01`,
      age,
      ageGroup: getAgeGroup(age),
      skinTypes,
      concerns,
      isPremium: false,
    };
    saveProfile(profile);
    setTimeout(() => router.push("/dashboard"), 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE4EC] via-white to-[#FFF0F5] flex flex-col">
      {/* Header */}
      <div className="px-4 pt-8 pb-4 max-w-lg mx-auto w-full">
        <p className="text-center text-2xl font-heading font-bold gradient-text mb-6">GlowUp ✨</p>
        <div className="flex gap-2 mb-2">
          {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
            <div
              key={i}
              className={clsx(
                "h-2 flex-1 rounded-full transition-all duration-500",
                i <= step ? "bg-[#FF3D7F]" : "bg-pink-200"
              )}
            />
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mb-2">
          Step {step + 1} of {TOTAL_STEPS}
        </p>
      </div>

      {/* Step content */}
      <div className="flex-1 px-4 pb-32 max-w-lg mx-auto w-full overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {/* Step 0 — Age */}
            {step === 0 && (
              <div className="text-center pt-4">
                <div className="text-6xl mb-4">🎂</div>
                <h2 className="text-3xl font-heading font-bold text-[#1A1A2E] mb-3">How old are you?</h2>
                <p className="text-gray-500 mb-10">Your age shapes your entire skincare approach.</p>
                <div className="glass-card p-8">
                  <div className="text-7xl font-heading font-bold gradient-text mb-4">{age}</div>
                  <input
                    type="range" min={13} max={70} value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className="w-full accent-[#FF3D7F] h-3 cursor-pointer"
                  />
                  <div className="flex justify-between text-sm text-gray-400 mt-2">
                    <span>13</span><span>70+</span>
                  </div>
                  <div className="mt-6 bg-[#FFE4EC] rounded-2xl p-4 text-sm text-[#FF3D7F] font-medium">
                    {getAgeLabel(age)}
                  </div>
                </div>
              </div>
            )}

            {/* Step 1 — Skin types (multi-select) */}
            {step === 1 && (
              <div className="pt-4">
                <div className="text-center mb-6">
                  <div className="text-5xl mb-3">🔍</div>
                  <h2 className="text-3xl font-heading font-bold text-[#1A1A2E] mb-2">
                    What are your skin types?
                  </h2>
                  <p className="text-gray-500">Select all that apply — skin can be more than one thing!</p>
                </div>
                <div className="space-y-3">
                  {SKIN_TYPES.map(({ value, label, emoji, desc }) => {
                    const selected = skinTypes.includes(value);
                    return (
                      <button
                        key={value}
                        onClick={() => setSkinTypes((prev) => toggle(prev, value))}
                        className={clsx(
                          "w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200",
                          selected
                            ? "border-[#FF3D7F] bg-[#FFF0F5] shadow-md shadow-pink-100"
                            : "border-[#f9c6d8] bg-white hover:border-[#FF3D7F]/50 hover:bg-[#FFF0F5]/50"
                        )}
                      >
                        <span className="text-3xl">{emoji}</span>
                        <div className="flex-1">
                          <p className="font-bold text-[#1A1A2E] text-lg">{label}</p>
                          <p className="text-gray-500 text-sm">{desc}</p>
                        </div>
                        <div
                          className={clsx(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs flex-shrink-0 transition-all",
                            selected
                              ? "bg-[#FF3D7F] border-[#FF3D7F] text-white"
                              : "border-gray-300"
                          )}
                        >
                          {selected && "✓"}
                        </div>
                      </button>
                    );
                  })}
                </div>
                {skinTypes.length > 0 && (
                  <p className="text-center text-sm text-[#FF3D7F] font-medium mt-4">
                    {skinTypes.length} selected ✓
                  </p>
                )}
              </div>
            )}

            {/* Step 2 — Concerns (multi-select) */}
            {step === 2 && (
              <div className="pt-4">
                <div className="text-center mb-8">
                  <div className="text-5xl mb-3">💬</div>
                  <h2 className="text-3xl font-heading font-bold text-[#1A1A2E] mb-2">
                    What are your skin concerns?
                  </h2>
                  <p className="text-gray-500">Pick all that apply.</p>
                </div>
                <div className="space-y-3">
                  {CONCERNS.map(({ value, label, emoji }) => {
                    const selected = concerns.includes(value);
                    return (
                      <button
                        key={value}
                        onClick={() => setConcerns((prev) => toggle(prev, value))}
                        className={clsx(
                          "w-full flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200",
                          selected
                            ? "border-[#FF3D7F] bg-[#FFF0F5] shadow-md shadow-pink-100"
                            : "border-[#f9c6d8] bg-white hover:border-[#FF3D7F]/50"
                        )}
                      >
                        <span className="text-3xl">{emoji}</span>
                        <p className="font-bold text-[#1A1A2E] text-lg flex-1">{label}</p>
                        <div
                          className={clsx(
                            "w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs flex-shrink-0 transition-all",
                            selected
                              ? "bg-[#FF3D7F] border-[#FF3D7F] text-white"
                              : "border-gray-300"
                          )}
                        >
                          {selected && "✓"}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3 — Name */}
            {step === 3 && (
              <div className="pt-4 text-center">
                <div className="text-6xl mb-4">🌸</div>
                <h2 className="text-3xl font-heading font-bold text-[#1A1A2E] mb-3">
                  What should we call you?
                </h2>
                <p className="text-gray-500 mb-8">Your personalized routine is almost ready!</p>
                <div className="glass-card p-8">
                  <input
                    type="text"
                    placeholder="Your name..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && canNext() && handleFinish()}
                    className="w-full text-center text-2xl font-heading font-bold text-[#1A1A2E] bg-transparent border-b-2 border-[#f9c6d8] focus:border-[#FF3D7F] outline-none pb-3 placeholder-pink-200 transition-colors"
                    autoFocus
                  />
                  <div className="mt-8 text-left space-y-2 text-sm text-gray-600">
                    <p className="font-semibold text-[#1A1A2E] mb-3">Your glow plan:</p>
                    <p>• Age: <span className="text-[#FF3D7F] font-bold">{age}</span></p>
                    <p>
                      • Skin types:{" "}
                      <span className="text-[#FF3D7F] font-bold capitalize">
                        {skinTypes.join(", ")}
                      </span>
                    </p>
                    <p>
                      • Concerns:{" "}
                      <span className="text-[#FF3D7F] font-bold">
                        {concerns.map((c) => CONCERN_LABELS[c]).join(", ")}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-[#f9c6d8] px-4 py-4">
        <div className="max-w-lg mx-auto flex gap-3">
          {step > 0 && (
            <Button variant="outline" size="lg" onClick={() => setStep((s) => s - 1)} className="flex-shrink-0">
              <ChevronLeft size={20} />
            </Button>
          )}
          {step < TOTAL_STEPS - 1 ? (
            <Button size="lg" className="flex-1" disabled={!canNext()} onClick={() => setStep((s) => s + 1)}>
              Continue
              <ChevronRight size={20} className="ml-2" />
            </Button>
          ) : (
            <Button size="lg" className="flex-1" disabled={!canNext() || loading} onClick={handleFinish}>
              {loading ? "Building your routine..." : (
                <><Sparkles size={20} className="mr-2" />See My Routine</>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
