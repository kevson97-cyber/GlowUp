"use client";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { UserProfile } from "@/types";
import { loadProfile, saveProfile, clearProfile } from "@/lib/storage";
import { Button } from "@/components/ui/Button";
import { getAgeGroup } from "@/lib/recommendation-engine";
import { Bell, User, LogOut, Star, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function SettingsPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState(22);
  const [amTime, setAmTime] = useState("07:00");
  const [pmTime, setPmTime] = useState("21:00");
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = useCallback(() => {
    const p = loadProfile();
    if (!p) {
      router.push("/quiz");
      return;
    }
    setProfile(p);
    setName(p.name);
    setAge(p.age);
  }, [router]);

  useEffect(() => {
    load();
    const amStored = localStorage.getItem("glowup_am_time");
    const pmStored = localStorage.getItem("glowup_pm_time");
    const notifStored = localStorage.getItem("glowup_notifications");
    if (amStored) setAmTime(amStored);
    if (pmStored) setPmTime(pmStored);
    if (notifStored) setNotificationsEnabled(notifStored === "true");
  }, [load]);

  const handleSave = () => {
    if (!profile) return;
    const updated: UserProfile = {
      ...profile,
      name,
      age,
      ageGroup: getAgeGroup(age),
    };
    saveProfile(updated);
    setProfile(updated);
    localStorage.setItem("glowup_am_time", amTime);
    localStorage.setItem("glowup_pm_time", pmTime);
    localStorage.setItem("glowup_notifications", String(notificationsEnabled));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleLogout = () => {
    clearProfile();
    router.push("/");
  };

  const handleNotificationToggle = async () => {
    if (!notificationsEnabled) {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        setNotificationsEnabled(true);
      }
    } else {
      setNotificationsEnabled(false);
    }
  };

  if (!profile) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-4xl animate-spin">✨</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-heading font-bold text-[#1A1A2E]">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your glow profile</p>
      </div>

      {/* Premium banner */}
      {!profile.isPremium && (
        <Link href="/premium">
          <div className="gradient-bg rounded-2xl p-5 text-white flex items-center justify-between hover:opacity-90 transition">
            <div className="flex items-center gap-3">
              <Star size={24} />
              <div>
                <p className="font-bold">Upgrade to Premium</p>
                <p className="text-sm opacity-80">AI photo analysis & more</p>
              </div>
            </div>
            <ChevronRight size={20} />
          </div>
        </Link>
      )}

      {/* Profile section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 space-y-5"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-[#FFE4EC] flex items-center justify-center">
            <User size={20} className="text-[#FF3D7F]" />
          </div>
          <h2 className="text-xl font-heading font-bold text-[#1A1A2E]">
            Profile
          </h2>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-600 mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border-2 border-[#f9c6d8] rounded-xl px-4 py-3 text-base text-[#1A1A2E] focus:border-[#FF3D7F] outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-600 mb-1.5">
            Age: <span className="text-[#FF3D7F]">{age}</span>
          </label>
          <input
            type="range"
            min={13}
            max={70}
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            className="w-full accent-[#FF3D7F] h-3 cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>13</span>
            <span>70+</span>
          </div>
          <p className="text-sm text-[#FF3D7F] mt-2 font-medium">
            Skin Types: <span className="capitalize font-bold">{profile.skinTypes.join(", ")}</span>
          </p>
        </div>
      </motion.div>

      {/* Notifications section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 space-y-5"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-[#FFE4EC] flex items-center justify-center">
            <Bell size={20} className="text-[#FF3D7F]" />
          </div>
          <h2 className="text-xl font-heading font-bold text-[#1A1A2E]">
            Reminders
          </h2>
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-[#1A1A2E]">Daily reminders</p>
            <p className="text-sm text-gray-500">AM & PM routine nudges</p>
          </div>
          <button
            onClick={handleNotificationToggle}
            className={`relative w-14 h-7 rounded-full transition-colors duration-200 ${
              notificationsEnabled ? "bg-[#FF3D7F]" : "bg-gray-200"
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow transition-transform duration-200 ${
                notificationsEnabled ? "translate-x-7" : ""
              }`}
            />
          </button>
        </div>

        {notificationsEnabled && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1.5">
                ☀️ Morning reminder
              </label>
              <input
                type="time"
                value={amTime}
                onChange={(e) => setAmTime(e.target.value)}
                className="border-2 border-[#f9c6d8] rounded-xl px-4 py-3 text-base text-[#1A1A2E] focus:border-[#FF3D7F] outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1.5">
                🌙 Night reminder
              </label>
              <input
                type="time"
                value={pmTime}
                onChange={(e) => setPmTime(e.target.value)}
                className="border-2 border-[#f9c6d8] rounded-xl px-4 py-3 text-base text-[#1A1A2E] focus:border-[#FF3D7F] outline-none"
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Save */}
      <Button
        size="lg"
        className="w-full"
        onClick={handleSave}
      >
        {saved ? "✓ Saved!" : "Save Changes"}
      </Button>

      {/* Retake quiz */}
      <button
        onClick={() => router.push("/quiz")}
        className="w-full py-3.5 rounded-full border-2 border-[#f9c6d8] text-gray-600 font-semibold hover:border-[#FF3D7F] hover:text-[#FF3D7F] transition text-base"
      >
        Retake Skin Quiz
      </button>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-red-400 font-semibold hover:bg-red-50 transition text-base"
      >
        <LogOut size={18} />
        Sign Out
      </button>
    </div>
  );
}
