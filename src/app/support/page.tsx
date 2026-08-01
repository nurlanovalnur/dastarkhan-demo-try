import { PublicShell } from "@/components/app-shell";
import { Card } from "@/components/ui";

export default function SupportPage() {
  return <PublicShell><main className="container-shell py-10"><Card className="p-8"><h1 className="font-display text-5xl font-bold text-forest">Поддержка</h1><p className="mt-3 text-[#6b6258]">Demo support: напишите ресторану или используйте mock-номер +7 701 555 24 24.</p></Card></main></PublicShell>;
}
