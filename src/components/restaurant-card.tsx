"use client";

import { Heart, MapPin, Star } from "lucide-react";
import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import { useDemoStore } from "@/lib/store";
import type { Restaurant } from "@/lib/types";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const favorites = useDemoStore((state) => state.favorites);
  const toggleFavorite = useDemoStore((state) => state.toggleFavorite);
  const active = favorites.includes(restaurant.id);
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={restaurant.images[0]?.url} alt={restaurant.images[0]?.alt} className="h-full w-full object-cover transition duration-200 hover:scale-[1.03]" loading="lazy" />
        <button
          onClick={() => toggleFavorite(restaurant.id)}
          className="absolute right-3 top-3 rounded-full border border-white/50 bg-cream/90 p-2 text-forest shadow"
          aria-label={active ? "Убрать из избранного" : "Добавить в избранное"}
        >
          <Heart className={`h-5 w-5 ${active ? "fill-terracotta text-terracotta" : ""}`} />
        </button>
      </div>
      <div className="grid gap-4 p-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-2xl font-bold text-forest">{restaurant.name}</h3>
            <span className="flex items-center gap-1 text-sm font-bold text-[#6a5c45]">
              <Star className="h-4 w-4 fill-gold text-gold" /> {restaurant.rating}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#665d52]">{restaurant.cuisine}</p>
          <p className="mt-2 flex items-center gap-1 text-sm text-[#746b60]">
            <MapPin className="h-4 w-4" /> {restaurant.area} · {restaurant.averageCheck.toLocaleString("ru-RU")} ₸
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {restaurant.tags.slice(0, 3).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <Link href={`/restaurants/${restaurant.slug}`}>
          <Button className="w-full">{restaurant.hasBooking ? "Выбрать стол" : "Скоро онлайн-бронь"}</Button>
        </Link>
      </div>
    </Card>
  );
}
