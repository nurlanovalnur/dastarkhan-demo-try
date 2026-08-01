"use client";

import { Heart } from "lucide-react";
import { PublicShell } from "@/components/app-shell";
import { RestaurantCard } from "@/components/restaurant-card";
import { Card } from "@/components/ui";
import { restaurants } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/store";

export default function FavoritesPage() {
  const favorites = useDemoStore((state) => state.favorites);
  const items = restaurants.filter((restaurant) => favorites.includes(restaurant.id));
  return (
    <PublicShell>
      <main className="container-shell py-10">
        <h1 className="font-display text-5xl font-bold text-forest">Избранное</h1>
        {items.length ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{items.map((restaurant) => <RestaurantCard key={restaurant.id} restaurant={restaurant} />)}</div>
        ) : (
          <Card className="mt-8 p-10 text-center">
            <Heart className="mx-auto h-10 w-10 text-gold" />
            <h2 className="mt-3 font-display text-3xl font-bold text-forest">Пока пусто</h2>
            <p className="text-[#6b6258]">Добавьте ресторан сердечком на карточке или странице ресторана.</p>
          </Card>
        )}
      </main>
    </PublicShell>
  );
}
