"use client";

import { Heart, Languages, LogOut, Shield, UserRound } from "lucide-react";
import Link from "next/link";
import { PublicShell } from "@/components/app-shell";
import { Button, Card } from "@/components/ui";
import { localeNames } from "@/lib/i18n";
import { useDemoStore } from "@/lib/store";
import type { Locale } from "@/lib/types";

export default function ProfilePage() {
  const user = useDemoStore((state) => state.user);
  const locale = useDemoStore((state) => state.locale);
  const setLocale = useDemoStore((state) => state.setLocale);
  const resetDemoData = useDemoStore((state) => state.resetDemoData);
  return (
    <PublicShell>
      <main className="container-shell grid gap-6 py-10 lg:grid-cols-[360px_1fr]">
        <Card className="p-6">
          <UserRound className="h-10 w-10 text-gold" />
          <h1 className="mt-4 font-display text-4xl font-bold text-forest">{user?.name ?? "Demo Guest"}</h1>
          <p className="text-[#6b6258]">{user?.phone ?? "+7 701 111 11 11"}</p>
          <Button variant="danger" className="mt-6" onClick={resetDemoData}><LogOut className="h-4 w-4" /> Выйти из demo account</Button>
        </Card>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-5">
            <Languages className="h-8 w-8 text-gold" />
            <h2 className="mt-3 font-display text-3xl font-bold text-forest">Язык</h2>
            <div className="mt-4 flex gap-2">
              {(["ru", "kk", "en"] as Locale[]).map((item) => <Button key={item} variant={locale === item ? "primary" : "secondary"} onClick={() => setLocale(item)}>{localeNames[item]}</Button>)}
            </div>
          </Card>
          <QuickLink href="/bookings" icon={<Shield />} title="My Bookings" text="Предстоящие, завершенные и отмененные брони." />
          <QuickLink href="/favorites" icon={<Heart />} title="Favorites" text="Сохраненные рестораны." />
          <QuickLink href="/staff/login" icon={<UserRound />} title="Войти как Staff" text="Demo credentials: host / demo123." />
        </div>
      </main>
    </PublicShell>
  );
}

function QuickLink({ href, icon, title, text }: { href: string; icon: React.ReactNode; title: string; text: string }) {
  return (
    <Link href={href}>
      <Card className="h-full p-5 transition hover:border-gold">
        <span className="text-gold [&_svg]:h-8 [&_svg]:w-8">{icon}</span>
        <h2 className="mt-3 font-display text-3xl font-bold text-forest">{title}</h2>
        <p className="text-sm text-[#6b6258]">{text}</p>
      </Card>
    </Link>
  );
}
