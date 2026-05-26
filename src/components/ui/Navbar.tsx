"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  Sparkles,
  BookOpen,
  ShoppingBag,
  LayoutDashboard,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/routine", label: "Routine", icon: Sparkles },
  { href: "/products", label: "Products", icon: ShoppingBag },
  { href: "/journal", label: "Journal", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <>
      {/* Top bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#f9c6d8]">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <span className="text-2xl font-heading font-bold gradient-text">
              GlowUp
            </span>
            <span className="text-xl">✨</span>
          </Link>
          <Link
            href="/premium"
            className="text-sm font-semibold bg-gradient-to-r from-[#FF3D7F] to-[#FFB347] text-white px-4 py-2 rounded-full hover:opacity-90 transition"
          >
            Go Premium
          </Link>
        </div>
      </header>

      {/* Bottom mobile nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-[#f9c6d8] pb-safe">
        <div className="flex items-center justify-around h-16">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "flex flex-col items-center gap-0.5 text-xs font-medium transition-colors min-w-0 px-2",
                  active ? "text-[#FF3D7F]" : "text-gray-400 hover:text-[#FF3D7F]"
                )}
              >
                <Icon
                  size={22}
                  strokeWidth={active ? 2.5 : 1.8}
                  className={active ? "text-[#FF3D7F]" : ""}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
