"use client";

import { CalendarDays, MapPinned, Search, Sparkles, UsersRound } from "lucide-react";
import Link from "next/link";
import { PublicShell } from "@/components/app-shell";
import { Ornament } from "@/components/brand";
import { RestaurantCard } from "@/components/restaurant-card";
import { Badge, Button, Card, Field, inputClass } from "@/components/ui";
import { restaurants } from "@/lib/demo-data";

export default function HomePage() {
  return (
    <PublicShell>
      <main>
        <section className="ornament-bg border-b border-line">
          <div className="container-shell grid gap-10 py-10 md:grid-cols-[1fr_0.9fr] md:py-16">
            <div className="flex flex-col justify-center">
              <div className="mb-5 flex items-center gap-3 text-gold">
                <Ornament className="h-10 w-10" />
                <span className="text-sm font-extrabold uppercase tracking-[0.12em]">Алматы · Demo booking</span>
              </div>
              <h1 className="font-display text-5xl font-bold leading-[0.95] text-forest md:text-7xl">Выберите не просто ресторан, а конкретный стол</h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-[#5f564c]">Посмотрите карту зала, выберите удобное место и подтвердите бронь онлайн.</p>
              <Card className="mt-8 p-4">
                <div className="grid gap-3 md:grid-cols-[1.3fr_0.8fr_0.8fr_0.7fr_auto]">
                  <Field label="Ресторан или кухня"><input className={inputClass} placeholder="Nomad, казахская кухня" /></Field>
                  <Field label="Город"><input className={inputClass} defaultValue="Алматы" /></Field>
                  <Field label="Дата"><input className={inputClass} type="date" defaultValue={new Date().toISOString().slice(0, 10)} /></Field>
                  <Field label="Гости"><select className={inputClass} defaultValue="4"><option>2</option><option>4</option><option>6</option></select></Field>
                  <Link href="/restaurants" className="self-end"><Button className="w-full"><Search className="h-4 w-4" /> Найти</Button></Link>
                </div>
              </Card>
            </div>
            <div className="relative min-h-[480px] overflow-hidden rounded-2xl border border-line bg-cream shadow-soft">
              <img src={restaurants[0].images[0].url} alt="Интерьер Nomad" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/50 bg-cream/94 p-5 shadow-panel backdrop-blur">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Badge tone="gold">Hot table</Badge>
                    <h2 className="mt-2 font-display text-4xl font-bold text-forest">Nomad</h2>
                    <p className="text-sm font-semibold text-[#665d52]">Казахская кухня · Медеу · 18 000 ₸</p>
                  </div>
                  <Link href="/restaurants/nomad/book"><Button>Выбрать стол</Button></Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="container-shell py-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-4xl font-bold text-forest">Рестораны Алматы</h2>
              <p className="text-[#675f55]">Небольшой curated demo-каталог без имитации тысяч заведений.</p>
            </div>
            <Link href="/restaurants" className="text-sm font-extrabold text-forest">Все рестораны</Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {restaurants.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}
          </div>
        </section>
        <section className="bg-[#efe6d8] py-12">
          <div className="container-shell grid gap-5 md:grid-cols-3">
            {[
              [MapPinned, "Выберите ресторан", "Откройте страницу, фото, меню и события."],
              [UsersRound, "Посмотрите доступные столы", "Dastarkhan подскажет подходящие, но выбор останется за вами."],
              [CalendarDays, "Подтвердите бронь", "Имя, телефон и demo OTP 1111 создадут бронь в Staff Web."]
            ].map(([Icon, title, text]) => (
              <Card key={title as string} className="p-6">
                <Icon className="h-8 w-8 text-gold" />
                <h3 className="mt-4 font-display text-3xl font-bold text-forest">{title as string}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6f655a]">{text as string}</p>
              </Card>
            ))}
          </div>
        </section>
        <section className="container-shell grid gap-6 py-12 lg:grid-cols-[1fr_0.8fr]">
          <Card className="p-6">
            <Badge tone="gold">Ближайшие события</Badge>
            <h2 className="mt-3 font-display text-4xl font-bold text-forest">Сегодня в Nomad</h2>
            <div className="mt-5 grid gap-3">
              {restaurants[0].events?.map((event) => (
                <div key={event.id} className="rounded-xl border border-line bg-white p-4">
                  <p className="text-sm font-extrabold text-gold">{event.dateLabel}</p>
                  <h3 className="font-bold text-forest">{event.title}</h3>
                  <p className="text-sm text-[#70665b]">{event.description}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <Sparkles className="h-8 w-8 text-gold" />
            <h2 className="mt-3 font-display text-4xl font-bold text-forest">Для ресторанов</h2>
            <p className="mt-2 text-[#675f55]">Гости выбирают конкретный стол, а команда видит брони, посадку и загрузку зала в одном интерфейсе.</p>
            <Link href="/for-restaurants"><Button className="mt-5">Посмотреть B2B-страницу</Button></Link>
          </Card>
        </section>
      </main>
    </PublicShell>
  );
}
