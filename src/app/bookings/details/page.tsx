import { Suspense } from "react";
import { PublicShell } from "@/components/app-shell";
import { MyBookingsView } from "@/components/booking-views";

export default function BookingDetailsPage() {
  return (
    <PublicShell>
      <Suspense fallback={null}>
        <MyBookingsView detail />
      </Suspense>
    </PublicShell>
  );
}
