import { Navbar } from "@/components/ui/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-20">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}
