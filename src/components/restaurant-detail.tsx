"use client";

import { Heart, MapPin, Phone, Share2 } from "lucide-react";
import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import { restaurants } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/store";
import type { Restaurant } from "@/lib/types";

export function RestaurantDetail({ restaurant }: { restaurant: Restaurant }) {
  const favorites = useDemoStore((state) => state.favorites);
  const toggleFavorite = useDemoStore((state) => state.toggleFavorite);
  const isNomad = restaurant.slug === "nomad";

  return (
    <main className="container-shell py-8">
      <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
        <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
          <img src={restaurant.images[0].url} alt={restaurant.images[0].alt} className="h-[420px] w-full object-cover" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">
          {(restaurant.images.slice(1, 3).length ? restaurant.images.slice(1, 3) : restaurant.images).map((image) => (
            <img key={image.id} src={image.url} alt={image.alt} className="h-full min-h-[196px] rounded-2xl border border-line object-cover shadow-panel" />
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <article className="grid gap-8">
          <section>
            <div className="flex flex-wrap gap-2">
              {restaurant.tags.map((tag) => (
                <Badge key={tag} tone={tag === "VIP" ? "gold" : "neutral"}>{tag}</Badge>
              ))}
            </div>
            <h1 className="mt-4 font-display text-6xl font-bold text-forest">{restaurant.name}</h1>
            <p className="mt-2 text-lg font-semibold text-[#5f564c]">{restaurant.cuisine} · {restaurant.area} · {restaurant.averageCheck.toLocaleString("ru-RU")} ₸</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[#655c52]">{restaurant.description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary"><Phone className="h-4 w-4" /> Позвонить</Button>
              <Button variant="secondary"><MapPin className="h-4 w-4" /> Маршрут</Button>
              <Button variant="secondary" onClick={() => toggleFavorite(restaurant.id)}>
                <Heart className={`h-4 w-4 ${favorites.includes(restaurant.id) ? "fill-terracotta text-terracotta" : ""}`} /> В избранное
              </Button>
              <Button variant="secondary"><Share2 className="h-4 w-4" /> Поделиться</Button>
            </div>
          </section>
          {isNomad ? (
            <>
              <InfoGrid />
              <MenuBlock />
              <EventsBlock />
              <Card className="p-6">
                <h2 className="font-display text-3xl font-bold text-forest">Важно знать</h2>
                <p className="mt-2 text-[#675f55]">Бронь держится 15 минут после выбранного времени. Отмена бесплатна до 2 часов до визита. Аллергии передаются ресторану отдельно от обычного комментария.</p>
              </Card>
            </>
          ) : (
            <Card className="p-6">
              <h2 className="font-display text-3xl font-bold text-forest">Онлайн-выбор стола скоро станет доступен</h2>
              <p className="mt-2 text-[#675f55]">Эта карточка показывает, как будет выглядеть партнерский ресторан в каталоге Dastarkhan.</p>
            </Card>
          )}
        </article>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Card className="grid gap-4 p-5">
            <h2 className="font-display text-3xl font-bold text-forest">Бронирование</h2>
            <p className="text-sm text-[#675f55]">{isNomad ? "Выберите дату, время и конкретный стол на карте зала." : "Для этого ресторана доступна только demo-страница."}</p>
            <div className="grid gap-2 text-sm">
              <span className="font-bold">{restaurant.address}</span>
              <span>{restaurant.hours}</span>
              <span>{restaurant.phone}</span>
            </div>
            <Link href={isNomad ? "/restaurants/nomad/book" : "/restaurants"}>
              <Button className="w-full">{isNomad ? "Забронировать стол" : "Вернуться в каталог"}</Button>
            </Link>
          </Card>
        </aside>
      </div>
    </main>
  );
}

function InfoGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        ["Основной зал", "Классическая посадка, окна и центр зала."],
        ["Терраса", "Зеленая зона для теплых вечеров."],
        ["VIP-зал", "Приватная посадка до 6 гостей."]
      ].map(([title, text]) => (
        <Card key={title} className="p-5"><h3 className="font-display text-2xl font-bold text-forest">{title}</h3><p className="mt-2 text-sm text-[#675f55]">{text}</p></Card>
      ))}
    </div>
  );
}

function MenuBlock() {
  const menu = restaurants[0].menu ?? [];
  return (
    <section>
      <h2 className="mb-4 font-display text-4xl font-bold text-forest">Меню</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {menu.map((category) => (
          <Card key={category.id} className="p-5">
            <h3 className="font-display text-2xl font-bold text-forest">{category.name}</h3>
            <div className="mt-4 grid gap-4">
              {category.items.map((item) => (
                <div key={item.id} className="border-b border-line pb-3">
                  <div className="flex justify-between gap-3"><b>{item.name}</b><b>{item.price.toLocaleString("ru-RU")} ₸</b></div>
                  <p className="mt-1 text-sm leading-6 text-[#6f655a]">{item.description}</p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

function EventsBlock() {
  return (
    <section>
      <h2 className="mb-4 font-display text-4xl font-bold text-forest">События</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {restaurants[0].events?.map((event) => (
          <Card key={event.id} className="p-5"><Badge tone="gold">{event.dateLabel}</Badge><h3 className="mt-3 font-display text-2xl font-bold text-forest">{event.title}</h3><p className="mt-2 text-sm text-[#675f55]">{event.description}</p></Card>
        ))}
      </div>
    </section>
  );
}
