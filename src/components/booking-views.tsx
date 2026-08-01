"use client";

import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { CalendarPlus, CheckCircle2, MapPin, Pencil, XCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Badge, Button, Card, Field, inputClass } from "@/components/ui";
import { halls } from "@/lib/demo-data";
import { statusLabels } from "@/lib/i18n";
import { useDemoStore } from "@/lib/store";
import type { Booking, BookingGuestDetails } from "@/lib/types";

export function ConfirmedView() {
  const searchParams = useSearchParams();
  const bookings = useDemoStore((state) => state.bookings);
  const bookingId = searchParams.get("bookingId");
  const booking = bookings.find((item) => item.id === bookingId) ?? bookings[0];
  return (
    <main className="container-shell py-10">
      <Card className="mx-auto max-w-3xl overflow-hidden">
        <div className="bg-forest p-8 text-center text-white">
          <CheckCircle2 className="mx-auto h-16 w-16 text-mint" />
          <h1 className="mt-4 font-display text-5xl font-bold">Бронь подтверждена</h1>
          <p className="mt-2 text-white/80">Номер брони: {booking?.id}</p>
        </div>
        {booking ? (
          <div className="grid gap-6 p-6">
            <BookingFacts booking={booking} />
            <div className="grid gap-3 sm:grid-cols-3">
              <Button variant="secondary"><MapPin className="h-4 w-4" /> Маршрут</Button>
              <Button variant="secondary"><CalendarPlus className="h-4 w-4" /> В календарь</Button>
              <Link href={`/bookings/details?bookingId=${encodeURIComponent(booking.id)}`}><Button className="w-full">Открыть детали</Button></Link>
            </div>
            <GuestDetailsForm booking={booking} />
          </div>
        ) : null}
      </Card>
    </main>
  );
}

export function MyBookingsView({ detail = false }: { detail?: boolean }) {
  const searchParams = useSearchParams();
  const bookings = useDemoStore((state) => state.bookings);
  const cancelGuestBooking = useDemoStore((state) => state.cancelGuestBooking);
  const booking = detail ? bookings.find((item) => item.id === searchParams.get("bookingId")) : undefined;
  if (detail) {
    return (
      <main className="container-shell py-10">
        {booking ? (
          <Card className="mx-auto grid max-w-4xl gap-6 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-gold">{booking.id}</p>
                <h1 className="font-display text-4xl font-bold text-forest">Детали брони</h1>
              </div>
              <Badge tone={booking.status === "Confirmed" ? "green" : booking.status.includes("Cancelled") ? "danger" : "gold"}>{statusLabels[booking.status]}</Badge>
            </div>
            <BookingFacts booking={booking} />
            <GuestDetailsForm booking={booking} />
            <Card className="grid gap-3 p-4 shadow-none">
              <h2 className="font-display text-2xl font-bold text-forest">История статуса</h2>
              {booking.history.map((item) => (
                <div key={`${item.at}-${item.status}`} className="flex justify-between gap-4 border-b border-line pb-2 text-sm">
                  <span className="font-bold">{statusLabels[item.status]}</span>
                  <span className="text-[#776d62]">{item.note}</span>
                </div>
              ))}
            </Card>
            <div className="flex flex-wrap gap-3">
              <Link href="/restaurants/nomad/book"><Button variant="secondary"><Pencil className="h-4 w-4" /> Изменить дату, время и стол</Button></Link>
              <Button variant="danger" onClick={() => cancelGuestBooking(booking.id)}><XCircle className="h-4 w-4" /> Отменить</Button>
            </div>
          </Card>
        ) : (
          <EmptyBookings />
        )}
      </main>
    );
  }
  const upcoming = bookings.filter((item) => item.status === "Confirmed" || item.status === "Arrived");
  const completed = bookings.filter((item) => item.status === "Completed" || item.status === "NoShow");
  const cancelled = bookings.filter((item) => item.status.includes("Cancelled"));
  return (
    <main className="container-shell py-10">
      <h1 className="font-display text-5xl font-bold text-forest">Мои бронирования</h1>
      <BookingSection title="Предстоящие" bookings={upcoming} />
      <BookingSection title="Завершенные" bookings={completed} />
      <BookingSection title="Отмененные" bookings={cancelled} />
      {!bookings.length ? <EmptyBookings /> : null}
    </main>
  );
}

function BookingSection({ title, bookings }: { title: string; bookings: Booking[] }) {
  if (!bookings.length) return null;
  return (
    <section className="mt-8">
      <h2 className="mb-3 font-display text-3xl font-bold text-forest">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {bookings.map((booking) => (
          <Card key={booking.id} className="grid gap-4 p-5">
            <div className="flex justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold text-forest">{booking.restaurantName}</h3>
                <p className="text-sm text-[#6f655a]">{booking.date} · {booking.time} · {booking.partySize} гостя · стол {booking.tableNumber}</p>
              </div>
              <Badge tone={booking.status === "Confirmed" ? "green" : "neutral"}>{statusLabels[booking.status]}</Badge>
            </div>
            <Link href={`/bookings/details?bookingId=${encodeURIComponent(booking.id)}`}><Button variant="secondary" className="w-full">Открыть детали</Button></Link>
          </Card>
        ))}
      </div>
    </section>
  );
}

function BookingFacts({ booking }: { booking: Booking }) {
  const hallName = halls.find((hall) => hall.id === booking.hall)?.name ?? booking.hall;
  return (
    <div className="grid gap-3 rounded-2xl border border-line bg-white p-4 sm:grid-cols-2">
      <Fact label="Ресторан" value={booking.restaurantName} />
      <Fact label="Дата" value={format(new Date(`${booking.date}T12:00:00`), "d MMMM yyyy", { locale: ru })} />
      <Fact label="Время" value={booking.time} />
      <Fact label="Гости" value={`${booking.partySize}`} />
      <Fact label="Зал" value={hallName} />
      <Fact label="Стол" value={booking.tableNumber} />
      <Fact label="Адрес" value="проспект Абая 150/230, Алматы" />
      <Fact label="Статус" value={statusLabels[booking.status]} />
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#8a8073]">{label}</p>
      <p className="font-bold text-ink">{value}</p>
    </div>
  );
}

function GuestDetailsForm({ booking }: { booking: Booking }) {
  const updateGuestDetails = useDemoStore((state) => state.updateGuestDetails);
  const [details, setDetails] = useState<BookingGuestDetails>(booking.guestDetails);
  function save() {
    updateGuestDetails(booking.id, details);
  }
  return (
    <Card className="grid gap-4 p-5 shadow-none">
      <div>
        <h2 className="font-display text-3xl font-bold text-forest">Добавить детали посещения</h2>
        <p className="mt-1 text-sm leading-6 text-[#70675c]">Dastarkhan передает информацию ресторану, но не гарантирует отсутствие аллергенов. Пожалуйста, также сообщите об аллергии сотруднику ресторана.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Аллергии">
          <input className={`${inputClass} border-[#d9aa87] bg-[#fff8f1]`} value={details.allergies ?? ""} onChange={(event) => setDetails({ ...details, allergies: event.target.value })} placeholder="Например, орехи" />
        </Field>
        <Field label="Повод">
          <input className={inputClass} value={details.occasion ?? ""} onChange={(event) => setDetails({ ...details, occasion: event.target.value })} placeholder="День рождения, деловая встреча" />
        </Field>
        <Field label="Пожелания">
          <input className={inputClass} value={details.wishes ?? ""} onChange={(event) => setDetails({ ...details, wishes: event.target.value })} placeholder="Тихий стол, детский стул" />
        </Field>
        <Field label="Доступность">
          <input className={inputClass} value={details.accessibility ?? ""} onChange={(event) => setDetails({ ...details, accessibility: event.target.value })} placeholder="Без ступеней, больше места" />
        </Field>
      </div>
      <Field label="Комментарий">
        <textarea className={inputClass} rows={3} value={details.comment ?? ""} onChange={(event) => setDetails({ ...details, comment: event.target.value })} />
      </Field>
      <Button onClick={save}>Сохранить детали</Button>
    </Card>
  );
}

function EmptyBookings() {
  return <Card className="mt-8 p-8 text-center text-[#6f655a]">Пока нет бронирований. Откройте Nomad и выберите стол для демо.</Card>;
}
