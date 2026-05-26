import Link from "next/link";
import { Sparkles, Star, ShieldCheck, RefreshCw } from "lucide-react";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Routine built for YOU",
    desc: "Answer a few quick questions and get a morning & night routine perfectly matched to your skin.",
  },
  {
    icon: Star,
    title: "Exact amounts & tips",
    desc: "No guessing. We tell you how much to use, how often, and exactly how to apply each product.",
  },
  {
    icon: RefreshCw,
    title: "Adapts as you grow",
    desc: "Your routine updates automatically as you age or log new skin concerns. It grows with you.",
  },
  {
    icon: ShieldCheck,
    title: "Dermatologist-approved picks",
    desc: "Every product is chosen based on skin science — not trends or sponsorships.",
  },
];

const TESTIMONIALS = [
  {
    name: "Ava, 17",
    text: "My acne has literally cleared up in 6 weeks following this routine. I wish I had this sooner!",
    emoji: "🌸",
  },
  {
    name: "Maya, 24",
    text: "I never knew the ORDER mattered so much. The tips for each product changed everything.",
    emoji: "✨",
  },
  {
    name: "Sasha, 31",
    text: "Finally a routine that doesn't cost $500. The drugstore picks actually work.",
    emoji: "💅",
  },
];

const SKIN_TYPES = [
  { label: "Oily", emoji: "✨" },
  { label: "Dry", emoji: "🌵" },
  { label: "Combo", emoji: "🌗" },
  { label: "Sensitive", emoji: "🌹" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#f9c6d8]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-2xl font-heading font-bold gradient-text">
            GlowUp ✨
          </span>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-semibold text-[#1A1A2E] hover:text-[#FF3D7F] transition"
            >
              Log in
            </Link>
            <Link
              href="/quiz"
              className="text-sm font-semibold bg-[#FF3D7F] text-white px-5 py-2.5 rounded-full hover:bg-[#e6005c] transition shadow-lg shadow-pink-200"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="gradient-bg text-white py-24 px-4 text-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2" />

        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span>🌟</span> Trusted by 10,000+ girls worldwide
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight mb-6">
            Your skin.
            <br />
            Your routine.
            <br />
            Your glow.
          </h1>
          <p className="text-lg md:text-xl opacity-90 mb-10 max-w-xl mx-auto font-body leading-relaxed">
            Answer 5 quick questions and get a personalized skincare routine
            built for your exact skin type, age, and concerns.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-white text-[#FF3D7F] font-bold text-lg px-10 py-5 rounded-full hover:scale-105 transition-transform shadow-xl"
          >
            <Sparkles size={20} />
            Start My Skin Quiz
          </Link>
          <p className="mt-4 text-sm opacity-75">Free • Takes 2 minutes • No credit card</p>
        </div>
      </section>

      {/* SKIN TYPE PILLS */}
      <section className="bg-white py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Works for all skin types
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {SKIN_TYPES.map(({ label, emoji }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-[#FFF0F5] border border-[#f9c6d8] px-5 py-2.5 rounded-full text-base font-semibold text-[#1A1A2E]"
              >
                <span>{emoji}</span> {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1A1A2E] mb-4">
              Everything your skin needs
            </h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto">
              Not a generic routine. Not a one-size-fits-all guide. This is
              built just for you.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="pink-card p-7">
                <div className="w-12 h-12 rounded-2xl bg-[#FFE4EC] flex items-center justify-center mb-4">
                  <Icon size={24} className="text-[#FF3D7F]" />
                </div>
                <h3 className="text-xl font-heading font-bold text-[#1A1A2E] mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1A1A2E] mb-14">
            How it works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Take the quiz", desc: "Tell us your age, skin type, and concerns. Takes 2 minutes." },
              { step: "2", title: "Get your routine", desc: "We build your AM & PM routine with real products, amounts, and tips." },
              { step: "3", title: "Watch it adapt", desc: "Log new concerns anytime. Your routine updates to keep up with you." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full gradient-bg text-white text-2xl font-heading font-bold flex items-center justify-center mb-4 shadow-lg shadow-pink-200">
                  {step}
                </div>
                <h3 className="text-xl font-heading font-bold text-[#1A1A2E] mb-2">{title}</h3>
                <p className="text-gray-500 text-center">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-[#1A1A2E] text-center mb-12">
            Real girls. Real glow.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, text, emoji }) => (
              <div key={name} className="glass-card p-6">
                <div className="text-4xl mb-4">{emoji}</div>
                <p className="text-gray-700 leading-relaxed mb-4 text-base">
                  &ldquo;{text}&rdquo;
                </p>
                <p className="text-sm font-bold text-[#FF3D7F]">— {name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-bg py-24 px-4 text-center text-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-heading font-bold mb-6">
            Ready to glow?
          </h2>
          <p className="text-lg opacity-90 mb-10">
            Join thousands of girls who found their perfect routine.
          </p>
          <Link
            href="/quiz"
            className="inline-flex items-center gap-2 bg-white text-[#FF3D7F] font-bold text-lg px-10 py-5 rounded-full hover:scale-105 transition-transform shadow-xl"
          >
            <Sparkles size={20} />
            Start My Skin Quiz — It&apos;s Free
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-[#f9c6d8] py-8 px-4 text-center">
        <p className="text-2xl font-heading font-bold gradient-text mb-2">GlowUp ✨</p>
        <p className="text-sm text-gray-400">
          Your personalized skincare companion
        </p>
      </footer>
    </div>
  );
}
