import { PublicShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function TermsPage() {
  return <PublicShell><main className="container-shell py-10"><Card className="p-8"><h1 className="font-display text-5xl font-bold text-forest">Terms</h1><p className="mt-3 text-[#6b6258]">Dastarkhan demo не является production-сервисом бронирования, не принимает оплату и не отправляет реальные SMS.</p></Card></main></PublicShell>;
}
