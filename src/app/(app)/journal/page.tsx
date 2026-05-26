"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ConcernEntry, UserProfile } from "@/types";
import { loadProfile, loadConcerns, addConcern, saveProfile } from "@/lib/storage";
import { buildRoutine, getRoutineDiff } from "@/lib/recommendation-engine";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Plus, X, Sparkles } from "lucide-react";
import { clsx } from "clsx";
import { v4 as uuidv4 } from "uuid";

const CONCERN_OPTIONS = [
  { value: "acne", label: "Acne & Breakouts", emoji: "🔴" },
  { value: "hyperpigmentation", label: "Dark Spots", emoji: "⚫" },
  { value: "anti_aging", label: "Anti-Aging", emoji: "⏳" },
  { value: "redness", label: "Redness", emoji: "🌹" },
  { value: "dryness", label: "Dryness", emoji: "💧" },
];

const SEVERITY_LABELS = ["", "Mild", "Moderate", "Severe"];

export default function JournalPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [entries, setEntries] = useState<ConcernEntry[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [concern, setConcern] = useState("");
  const [notes, setNotes] = useState("");
  const [severity, setSeverity] = useState<1 | 2 | 3>(1);
  const [diff, setDiff] = useState<{ added: string[]; removed: string[] } | null>(null);

  const refresh = useCallback(() => {
    setEntries(loadConcerns());
  }, []);

  useEffect(() => {
    const p = loadProfile();
    if (!p) {
      router.push("/quiz");
      return;
    }
    setProfile(p);
    refresh();
  }, [router, refresh]);

  const handleSubmit = () => {
    if (!concern || !profile) return;

    const oldRoutine = buildRoutine(profile.age, profile.skinTypes, profile.concerns);
    const allOld = [...oldRoutine.am.budget, ...oldRoutine.pm.budget];

    const newEntry: ConcernEntry = {
      id: uuidv4(),
      concern,
      notes,
      severity,
      createdAt: new Date().toISOString(),
    };

    const isConcernType = ["acne", "hyperpigmentation", "anti_aging", "redness", "dryness"].includes(concern);
    let updatedProfile = profile;
    if (isConcernType && !profile.concerns.includes(concern as never)) {
      updatedProfile = {
        ...profile,
        concerns: [...profile.concerns, concern as never],
      };
      saveProfile(updatedProfile);
      setProfile(updatedProfile);
    }

    addConcern(newEntry);
    refresh();

    const newRoutine = buildRoutine(updatedProfile.age, updatedProfile.skinTypes, updatedProfile.concerns);
    const allNew = [...newRoutine.am.budget, ...newRoutine.pm.budget];
    const { added, removed } = getRoutineDiff(allOld, allNew);

    if (added.length > 0 || removed.length > 0) {
      setDiff({
        added: added.map((p) => p.name),
        removed: removed.map((p) => p.name),
      });
    }

    setConcern("");
    setNotes("");
    setSeverity(1);
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold text-[#1A1A2E]">
            Skin Journal
          </h1>
          <p className="text-gray-500 mt-1">Log concerns to update your routine</p>
        </div>
        <Button onClick={() => setShowForm(true)}>
          <Plus size={18} className="mr-1" />
          Add
        </Button>
      </div>

      {/* Routine update diff notification */}
      <AnimatePresence>
        {diff && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-gradient-to-r from-[#FF3D7F] to-[#FF7043] text-white rounded-2xl p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold flex items-center gap-2 mb-2">
                  <Sparkles size={18} />
                  Your routine was updated!
                </p>
                {diff.added.length > 0 && (
                  <p className="text-sm opacity-90">
                    Added: {diff.added.join(", ")}
                  </p>
                )}
                {diff.removed.length > 0 && (
                  <p className="text-sm opacity-90">
                    Removed: {diff.removed.join(", ")}
                  </p>
                )}
              </div>
              <button
                onClick={() => setDiff(null)}
                className="text-white/70 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add concern form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="glass-card p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-heading font-bold text-[#1A1A2E]">
                  New Concern
                </h2>
                <button
                  onClick={() => setShowForm(false)}
                  className="w-8 h-8 rounded-full bg-[#FFE4EC] flex items-center justify-center text-[#FF3D7F] hover:bg-pink-200 transition"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Concern type */}
              <div>
                <p className="text-sm font-bold text-gray-600 mb-2">
                  What&apos;s your concern?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CONCERN_OPTIONS.map(({ value, label, emoji }) => (
                    <button
                      key={value}
                      onClick={() => setConcern(value)}
                      className={clsx(
                        "flex items-center gap-2 p-3 rounded-xl border-2 text-left text-sm font-medium transition-all",
                        concern === value
                          ? "border-[#FF3D7F] bg-[#FFF0F5] text-[#1A1A2E]"
                          : "border-[#f9c6d8] bg-white text-gray-600 hover:border-[#FF3D7F]/50"
                      )}
                    >
                      <span>{emoji}</span> {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Severity */}
              <div>
                <p className="text-sm font-bold text-gray-600 mb-2">
                  How severe?
                </p>
                <div className="flex gap-2">
                  {([1, 2, 3] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSeverity(s)}
                      className={clsx(
                        "flex-1 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all",
                        severity === s
                          ? "border-[#FF3D7F] bg-[#FF3D7F] text-white"
                          : "border-[#f9c6d8] bg-white text-gray-600 hover:border-[#FF3D7F]/50"
                      )}
                    >
                      {SEVERITY_LABELS[s]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <p className="text-sm font-bold text-gray-600 mb-2">
                  Notes (optional)
                </p>
                <textarea
                  rows={3}
                  placeholder="Describe what you're noticing..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full border-2 border-[#f9c6d8] rounded-xl p-3 text-sm text-[#1A1A2E] placeholder-gray-300 resize-none focus:border-[#FF3D7F] outline-none"
                />
              </div>

              <Button
                className="w-full"
                disabled={!concern}
                onClick={handleSubmit}
              >
                <Sparkles size={16} className="mr-2" />
                Log & Update Routine
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Entries timeline */}
      {entries.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-5xl mb-4">📓</p>
          <p className="text-xl font-heading font-bold text-[#1A1A2E]">
            Your journal is empty
          </p>
          <p className="text-gray-500 mt-2 mb-6">
            Log a concern to get personalized routine updates
          </p>
          <Button onClick={() => setShowForm(true)}>
            <Plus size={16} className="mr-2" />
            Add First Entry
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry, idx) => {
            const option = CONCERN_OPTIONS.find((o) => o.value === entry.concern);
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="pink-card p-5"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{option?.emoji ?? "📝"}</span>
                    <div>
                      <p className="font-bold text-[#1A1A2E]">
                        {option?.label ?? entry.concern}
                      </p>
                      <p className="text-xs text-gray-400">
                        {new Date(entry.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={
                      entry.severity === 3 ? "coral" : entry.severity === 2 ? "gold" : "muted"
                    }
                  >
                    {SEVERITY_LABELS[entry.severity]}
                  </Badge>
                </div>
                {entry.notes && (
                  <p className="text-sm text-gray-600 bg-white rounded-xl p-3 mt-2">
                    {entry.notes}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
