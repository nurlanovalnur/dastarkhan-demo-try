"use client";

import { CalendarDays, Home, Menu, Search, UserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand";
import { Button } from "@/components/ui";
import { localeNames, t } from "@/lib/i18n";
import { useDemoStore } from "@/lib/store";
import type { Locale } from "@/lib/types";

const nav = [
  { href: "/restaurants", key: "restaurants" },
  { href: "/bookings", key: "bookings" },
  { href: "/favorites", key: "favorites" },
  { href: "/for-restaurants", key: "forRestaurants" }
];

export function PublicShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const locale = useDemoStore((state) => state.locale);
  const setLocale = useDemoStore((state) => state.setLocale);
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ivory/92 backdrop-blur">
        <div className="container-shell flex min-h-20 items-center justify-between gap-4">
          <Logo compact />
          <nav className="hidden items-center gap-6 text-sm font-bold text-[#564e45] lg:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-forest">
                {t(locale, item.key)}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 md:flex">
            <span className="rounded-full border border-line bg-cream px-3 py-2 text-sm font-bold text-forest">Алматы</span>
            <div className="flex rounded-full border border-line bg-cream p-1">
              {(["ru", "kk", "en"] as Locale[]).map((item) => (
                <button
                  key={item}
                  onClick={() => setLocale(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${locale === item ? "bg-forest text-white" : "text-[#766c61]"}`}
                >
                  {localeNames[item]}
                </button>
              ))}
            </div>
            <Link href="/profile">
              <Button variant="secondary">Профиль</Button>
            </Link>
          </div>
          <button className="rounded-xl border border-line bg-cream p-3 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Открыть меню">
            <Menu className="h-5 w-5" />
          </button>
        </div>
        {open ? (
          <div className="container-shell grid gap-2 pb-4 md:hidden">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-xl border border-line bg-cream px-4 py-3 text-sm font-bold" onClick={() => setOpen(false)}>
                {t(locale, item.key)}
              </Link>
            ))}
          </div>
        ) : null}
      </header>
      {children}
      <footer className="border-t border-line bg-[#efe6d8] py-10">
        <div className="container-shell grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-sm leading-6 text-[#6b6257]">Закрытая демонстрационная версия без реальных платежей, SMS и персональных данных. Бронирования сохраняются локально в браузере.</p>
          </div>
          <div className="grid gap-2 text-sm font-semibold text-[#62594e]">
            <Link href="/support">Поддержка</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
          <div className="grid gap-2 text-sm font-semibold text-[#62594e]">
            <Link href="/staff/login">Войти как Staff</Link>
            <Link href="/for-restaurants">Для ресторанов</Link>
          </div>
        </div>
      </footer>
      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-line bg-cream px-2 py-2 md:hidden">
        {[
          ["/", Home, "Home"],
          ["/restaurants", Search, "Поиск"],
          ["/bookings", CalendarDays, "Брони"],
          ["/profile", UserRound, "Профиль"]
        ].map(([href, Icon, label]) => (
          <Link key={href as string} href={href as string} className="grid place-items-center gap-1 rounded-xl py-2 text-[11px] font-bold text-forest">
            <Icon className="h-5 w-5" />
            {label as string}
          </Link>
        ))}
      </nav>
    </div>
  );
}
