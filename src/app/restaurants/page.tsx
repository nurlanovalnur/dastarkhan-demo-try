"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { PublicShell } from "@/components/app-shell";
import { RestaurantCard } from "@/components/restaurant-card";
import { Button, Card, Field, inputClass } from "@/components/ui";
import { restaurants } from "@/lib/demo-data";

export default function RestaurantsPage() {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [maxCheck, setMaxCheck] = useState("all");
  const [partySize, setPartySize] = useState("4");
  const [sort, setSort] = useState("relevance");
  const filtered = useMemo(() => {
    return restaurants
      .filter((restaurant) => `${restaurant.name} ${restaurant.cuisine}`.toLowerCase().includes(query.toLowerCase()))
      .filter((restaurant) => !tag || restaurant.tags.includes(tag))
      .filter((restaurant) => maxCheck === "all" || restaurant.averageCheck <= Number(maxCheck))
      .sort((a, b) => (sort === "check" ? a.averageCheck - b.averageCheck : b.rating - a.rating));
  }, [query, tag, maxCheck, sort]);
  const tags = Array.from(new Set(restaurants.flatMap((restaurant) => restaurant.tags)));
  return (
    <PublicShell>
      <main className="container-shell py-10">
        <div className="mb-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-gold">Каталог</p>
          <h1 className="font-display text-5xl font-bold text-forest">Рестораны Алматы</h1>
        </div>
        <Card className="mb-8 p-4">
          <div className="grid gap-3 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr_1fr_auto]">
            <Field label="Поиск"><input className={inputClass} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Название или кухня" /></Field>
            <Field label="Кухня / тег"><select className={inputClass} value={tag} onChange={(event) => setTag(event.target.value)}><option value="">Все</option>{tags.map((item) => <option key={item}>{item}</option>)}</select></Field>
            <Field label="Средний чек"><select className={inputClass} value={maxCheck} onChange={(event) => setMaxCheck(event.target.value)}><option value="all">Любой</option><option value="15000">до 15 000 ₸</option><option value="20000">до 20 000 ₸</option></select></Field>
            <Field label="Гости"><select className={inputClass} value={partySize} onChange={(event) => setPartySize(event.target.value)}><option>2</option><option>4</option><option>6</option><option>8</option></select></Field>
            <Field label="Сортировка"><select className={inputClass} value={sort} onChange={(event) => setSort(event.target.value)}><option value="relevance">Релевантность</option><option value="check">Средний чек</option></select></Field>
            <Button variant="secondary" className="self-end" onClick={() => { setQuery(""); setTag(""); setMaxCheck("all"); setSort("relevance"); }}>
              <X className="h-4 w-4" /> Сброс
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#776d62]"><SlidersHorizontal className="h-4 w-4" /> Терраса, VIP, завтрак и размер компании работают как demo-фильтры.</div>
        </Card>
        {filtered.length ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filtered.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Search className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-3 font-display text-3xl font-bold text-forest">Ничего не найдено</h2>
            <p className="text-[#6d655b]">Попробуйте другой запрос или сбросьте фильтры.</p>
          </Card>
        )}
      </main>
    </PublicShell>
  );
}
