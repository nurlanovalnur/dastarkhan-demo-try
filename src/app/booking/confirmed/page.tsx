import { Suspense } from "react";
import { PublicShell } from "@/components/app-shell";
import { ConfirmedView } from "@/components/booking-views";

export default function ConfirmedPage() {
  return (
    <PublicShell>
      <Suspense fallback={null}>
        <ConfirmedView />
      </Suspense>
    </PublicShell>
  );
}
