"use client";

import { CheckCircle2, ClipboardList, LayoutDashboard, Map, Send, UsersRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PublicShell } from "@/components/app-shell";
import { FloorMap } from "@/components/floor-map";
import { Badge, Button, Card, Field, inputClass } from "@/components/ui";
import { useDemoStore } from "@/lib/store";

export default function ForRestaurantsPage() {
  const bookings = useDemoStore((state) => state.bookings);
  const blocks = useDemoStore((state) => state.tableBlocks);
  const walkIns = useDemoStore((state) => state.walkIns);
  const [sent, setSent] = useState(false);
  return (
    <PublicShell>
      <main>
        <section className="border-b border-line bg-[#efe6d8]">
          <div className="container-shell grid gap-8 py-12 lg:grid-cols-[1fr_0.95fr]">
            <div className="flex flex-col justify-center">
              <Badge tone="gold">Для ресторанов</Badge>
              <h1 className="mt-4 font-display text-5xl font-bold leading-none text-forest md:text-7xl">Управляйте бронированиями и посадкой в одном месте</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#61584e]">Dastarkhan позволяет гостям выбирать конкретный стол, а вашей команде - видеть брони, посадку и текущую загрузку зала в реальном времени.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#pilot"><Button><Send className="h-4 w-4" /> Запросить пилот</Button></a>
                <Link href="/staff/login"><Button variant="secondary">Посмотреть Staff Demo</Button></Link>
              </div>
            </div>
            <Card className="p-4">
              <FloorMap hall="main" date={new Date().toISOString().slice(0, 10)} time="19:00" partySize={4} bookings={bookings} blocks={blocks} walkIns={walkIns} staffMode />
            </Card>
          </div>
        </section>
        <section className="container-shell grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-4">
          {[
            [ClipboardList, "Меньше ручной работы", "Звонки, WhatsApp и ручные брони собираются в одном рабочем списке."],
            [Map, "Понятная посадка", "Команда видит текущую карту зала, walk-in и недоступные столы."],
            [UsersRound, "Лучший guest experience", "Гость сам выбирает конкретное место, а не объясняет его по телефону."],
            [LayoutDashboard, "Staff Web", "Статусы визита, аллергии, пожелания и внутренние заметки рядом с бронью."]
          ].map(([Icon, title, text]) => (
            <Card key={title as string} className="p-6">
              <Icon className="h-8 w-8 text-gold" />
              <h2 className="mt-4 font-display text-3xl font-bold text-forest">{title as string}</h2>
              <p className="mt-2 text-sm leading-6 text-[#6b6258]">{text as string}</p>
            </Card>
          ))}
        </section>
        <section className="bg-[#efe6d8] py-12">
          <div className="container-shell grid gap-6 lg:grid-cols-[0.9fr_1fr]">
            <div>
              <h2 className="font-display text-5xl font-bold text-forest">Как это работает</h2>
              <div className="mt-6 grid gap-3">
                {["Гость выбирает ресторан и конкретный стол.", "Бронь появляется в Staff Web.", "Сотрудник отмечает приход и видит аллергии отдельно.", "После завершения визита стол освобождается."].map((item) => (
                  <div key={item} className="flex gap-3 rounded-xl border border-line bg-cream p-4"><CheckCircle2 className="h-5 w-5 text-forest" /><span className="font-bold text-[#5e554c]">{item}</span></div>
                ))}
              </div>
            </div>
            <Card className="p-5">
              <h3 className="font-display text-3xl font-bold text-forest">Preview Staff Web</h3>
              <div className="mt-4 grid gap-3">
                {bookings.slice(0, 3).map((booking) => (
                  <div key={booking.id} className="rounded-xl border border-line bg-white p-4">
                    <div className="flex justify-between"><b>{booking.time} · {booking.guestName}</b><Badge tone={booking.guestDetails.allergies ? "danger" : "green"}>{booking.guestDetails.allergies ? "Аллергия" : "OK"}</Badge></div>
                    <p className="text-sm text-[#6b6258]">Стол {booking.tableNumber}, {booking.partySize} гостя, {booking.guestPhone}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </section>
        <section id="pilot" className="container-shell grid gap-8 py-12 lg:grid-cols-[0.9fr_1fr]">
          <div>
            <Badge tone="gold">Пилот</Badge>
            <h2 className="mt-3 font-display text-5xl font-bold text-forest">Пилотный запуск для первых ресторанов Алматы</h2>
            <p className="mt-4 text-[#665d52]">Без сложных тарифов в демо: цель - показать, как может выглядеть shareable restaurant page и рабочая посадка.</p>
          </div>
          <Card className="p-6">
            {sent ? (
              <div className="grid place-items-center gap-3 py-10 text-center">
                <CheckCircle2 className="h-12 w-12 text-forest" />
                <h3 className="font-display text-4xl font-bold text-forest">Заявка сохранена в демо-режиме</h3>
                <Link href="/staff/login"><Button>Перейти в Staff Demo</Button></Link>
              </div>
            ) : (
              <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); setSent(true); }}>
                <Field label="Имя"><input className={inputClass} required /></Field>
                <Field label="Ресторан"><input className={inputClass} required /></Field>
                <Field label="Телефон"><input className={inputClass} required /></Field>
                <Field label="Комментарий"><textarea className={inputClass} rows={4} /></Field>
                <Button type="submit">Запросить пилот</Button>
              </form>
            )}
          </Card>
        </section>
      </main>
    </PublicShell>
  );
}
