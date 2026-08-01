"use client";

import { CalendarCheck, LayoutDashboard, LogOut, Map, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui";
import { useDemoStore } from "@/lib/store";

export function StaffShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const staffLoggedIn = useDemoStore((state) => state.staffLoggedIn);
  const staffLogout = useDemoStore((state) => state.staffLogout);
  const resetDemoData = useDemoStore((state) => state.resetDemoData);
  useEffect(() => {
    if (!staffLoggedIn) router.replace("/staff/login");
  }, [router, staffLoggedIn]);
  if (!staffLoggedIn) {
    return null;
  }
  return (
    <div className="min-h-screen bg-[#f2eadc] lg:grid lg:grid-cols-[280px_1fr]">
      <aside className="hidden border-r border-line bg-cream p-5 lg:block">
        <Logo compact />
        <div className="mt-6 rounded-2xl border border-line bg-[#f8f1e7] p-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-gold">Restaurant</p>
          <p className="font-display text-3xl font-bold text-forest">Nomad</p>
          <p className="text-sm text-[#6d645a]">Host: Алия</p>
        </div>
        <nav className="mt-6 grid gap-2 text-sm font-extrabold text-forest">
          <Link className="rounded-xl px-4 py-3 hover:bg-mint" href="/staff"><LayoutDashboard className="mr-2 inline h-4 w-4" /> Today Overview</Link>
          <Link className="rounded-xl px-4 py-3 hover:bg-mint" href="/staff/bookings"><CalendarCheck className="mr-2 inline h-4 w-4" /> Брони</Link>
          <Link className="rounded-xl px-4 py-3 hover:bg-mint" href="/staff/map"><Map className="mr-2 inline h-4 w-4" /> Карта зала</Link>
        </nav>
        <div className="mt-8 grid gap-3">
          <Button variant="secondary" onClick={resetDemoData}><RotateCcw className="h-4 w-4" /> Сбросить demo data</Button>
          <Button variant="ghost" onClick={() => { staffLogout(); router.push("/staff/login"); }}><LogOut className="h-4 w-4" /> Выйти</Button>
        </div>
      </aside>
      <div>
        <header className="sticky top-0 z-40 flex items-center justify-between border-b border-line bg-cream/95 px-4 py-3 backdrop-blur lg:hidden">
          <Logo compact />
          <Link href="/staff/map"><Button variant="secondary">Карта</Button></Link>
        </header>
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
        <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-line bg-cream p-2 text-xs font-bold text-forest lg:hidden">
          <Link className="rounded-xl py-2 text-center" href="/staff">Overview</Link>
          <Link className="rounded-xl py-2 text-center" href="/staff/bookings">Брони</Link>
          <Link className="rounded-xl py-2 text-center" href="/staff/map">Карта</Link>
        </nav>
      </div>
    </div>
  );
}
