import { PublicShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function PrivacyPage() {
  return <PublicShell><main className="container-shell py-10"><Card className="p-8"><h1 className="font-display text-5xl font-bold text-forest">Privacy</h1><p className="mt-3 text-[#6b6258]">Это demo build. Данные сохраняются только в localStorage вашего браузера и не отправляются на backend.</p></Card></main></PublicShell>;
}
