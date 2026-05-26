"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Eye, EyeOff } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // TODO: Supabase auth.signUp({ email, password, options: { data: { name } } })
    await new Promise((r) => setTimeout(r, 600));
    router.push("/quiz");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE4EC] via-white to-[#FFF0F5] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-heading font-bold gradient-text">
            GlowUp ✨
          </Link>
          <h1 className="text-2xl font-heading font-bold text-[#1A1A2E] mt-4 mb-2">
            Create your account
          </h1>
          <p className="text-gray-500">Start your glow journey — it&apos;s free</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1.5">
                Your name
              </label>
              <input
                type="text"
                required
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border-2 border-[#f9c6d8] rounded-xl px-4 py-3 text-base text-[#1A1A2E] placeholder-gray-300 focus:border-[#FF3D7F] outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-[#f9c6d8] rounded-xl px-4 py-3 text-base text-[#1A1A2E] placeholder-gray-300 focus:border-[#FF3D7F] outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  required
                  placeholder="At least 8 characters"
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border-2 border-[#f9c6d8] rounded-xl px-4 py-3 pr-12 text-base text-[#1A1A2E] placeholder-gray-300 focus:border-[#FF3D7F] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF3D7F]"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? "Creating account..." : "Create Account — It's Free"}
            </Button>
          </form>

          <p className="text-xs text-gray-400 text-center mt-4">
            By signing up you agree to our{" "}
            <span className="text-[#FF3D7F]">Terms</span> and{" "}
            <span className="text-[#FF3D7F]">Privacy Policy</span>.
          </p>

          <div className="text-center mt-5">
            <p className="text-gray-500 text-sm">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-[#FF3D7F] font-bold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
