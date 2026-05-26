"use client";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { loadProfile, saveProfile } from "@/lib/storage";

function SuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"loading" | "done" | "error">("loading");

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (!sessionId) { router.push("/premium"); return; }

    // Mark profile as premium in localStorage
    const profile = loadProfile();
    if (profile) {
      saveProfile({ ...profile, isPremium: true });
    } else {
      // Store a flag so quiz completion picks it up
      localStorage.setItem("glowup_premium", "true");
    }

    setStatus("done");
    const t = setTimeout(() => router.push("/dashboard"), 3000);
    return () => clearTimeout(t);
  }, [router, searchParams]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: "linear-gradient(135deg, #FF3D7F 0%, #FF7043 100%)" }}>
      {status === "loading" && (
        <div className="text-6xl animate-spin">✨</div>
      )}
      {status === "done" && (
        <>
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold text-white mb-3">
            You&apos;re Premium!
          </h1>
          <p className="text-white/85 text-lg mb-8">
            Your 7-day free trial is now active. Welcome to the glow-up.
          </p>
          <div className="bg-white/20 rounded-2xl px-6 py-4 text-white text-sm">
            Redirecting you to your dashboard…
          </div>
        </>
      )}
    </div>
  );
}

export default function PremiumSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #FF3D7F 0%, #FF7043 100%)" }}>
        <div className="text-6xl animate-spin">✨</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
