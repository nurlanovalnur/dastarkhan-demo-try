import { notFound } from "next/navigation";
import { PublicShell } from "@/components/app-shell";
import { RestaurantDetail } from "@/components/restaurant-detail";
import { restaurants } from "@/lib/demo-data";

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({ slug: restaurant.slug }));
}

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const restaurant = restaurants.find((item) => item.slug === slug);
  if (!restaurant) notFound();

  return (
    <PublicShell>
      <RestaurantDetail restaurant={restaurant} />
    </PublicShell>
  );
}
