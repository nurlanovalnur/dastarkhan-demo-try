"use client";

import { AlertTriangle, CheckCircle2, Clock, Plus, Search, UserCheck, UsersRound, XCircle } from "lucide-react";
import { useState } from "react";
import { FloorMap } from "@/components/floor-map";
import { Badge, Button, Card, Field, inputClass } from "@/components/ui";
import { halls } from "@/lib/demo-data";
import { statusLabels } from "@/lib/i18n";
import { useDemoStore } from "@/lib/store";
import type { Booking, BookingStatus, HallId, TableAvailability } from "@/lib/types";

export function StaffOverview() {
  const bookings = useDemoStore((state) => state.bookings);
  const walkIns = useDemoStore((state) => state.walkIns);
  const todays = bookings.filter((booking) => booking.date === new Date().toISOString().slice(0, 10));
  const arrived = bookings.filter((booking) => booking.status === "Arrived");
  const completed = bookings.filter((booking) => booking.status === "Completed");
  const next = bookings.filter((booking) => booking.status === "Confirmed").sort((a, b) => a.time.localeCompare(b.time))[0];
  return (
    <div className="grid gap-6">
      <StaffTitle title="Today Overview" text="Брони, гости в зале и ближайшие действия Nomad." />
      <div className="grid gap-4 md:grid-cols-4">
        <Kpi icon={<Clock />} label="Всего броней" value={`${todays.length}`} />
        <Kpi icon={<UsersRound />} label="Ожидаются" value={`${bookings.filter((booking) => booking.status === "Confirmed").length}`} />
        <Kpi icon={<UserCheck />} label="Сейчас в зале" value={`${arrived.length + walkIns.filter((walkIn) => walkIn.active).length}`} />
        <Kpi icon={<CheckCircle2 />} label="Завершенные" value={`${completed.length}`} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <Card className="p-5">
          <h2 className="font-display text-3xl font-bold text-forest">Timeline ближайших броней</h2>
          <div className="mt-4 grid gap-3">
            {bookings.slice(0, 7).map((booking) => <StaffBookingRow key={booking.id} booking={booking} />)}
          </div>
        </Card>
        <Card className="p-5">
          <AlertTriangle className="h-7 w-7 text-gold" />
          <h2 className="mt-3 font-display text-3xl font-bold text-forest">Предупреждения</h2>
          <p className="mt-2 text-sm text-[#6b6258]">{next ? `Следующая бронь: ${next.time}, стол ${next.tableNumber}, ${next.guestName}.` : "Ближайших подтвержденных броней нет."}</p>
          <p className="mt-3 text-sm text-[#6b6258]">Аллергии отображаются отдельным badge в списке и деталях брони.</p>
        </Card>
      </div>
    </div>
  );
}

export function StaffBookings() {
  const bookings = useDemoStore((state) => state.bookings);
  const [query, setQuery] = useState("");
  const [status, setStatusFilter] = useState<BookingStatus | "all">("all");
  const filtered = bookings.filter((booking) => {
    const haystack = `${booking.guestName} ${booking.guestPhone} ${booking.id}`.toLowerCase();
    return haystack.includes(query.toLowerCase()) && (status === "all" || booking.status === status);
  });
  return (
    <div className="grid gap-6">
      <StaffTitle title="Брони" text="Поиск, статусы, аллергии и быстрые действия." />
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-[1fr_220px]">
          <Field label="Поиск"><input className={inputClass} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Имя, телефон или номер" /></Field>
          <Field label="Статус"><select className={inputClass} value={status} onChange={(event) => setStatusFilter(event.target.value as BookingStatus | "all")}><option value="all">Все</option>{Object.keys(statusLabels).map((key) => <option key={key} value={key}>{statusLabels[key as BookingStatus]}</option>)}</select></Field>
        </div>
      </Card>
      <div className="grid gap-3">
        {filtered.map((booking) => <StaffBookingRow key={booking.id} booking={booking} details />)}
        {!filtered.length ? <Card className="p-8 text-center text-[#6c6258]"><Search className="mx-auto h-8 w-8 text-gold" /> Ничего не найдено</Card> : null}
      </div>
    </div>
  );
}

export function StaffMapView() {
  const bookings = useDemoStore((state) => state.bookings);
  const walkIns = useDemoStore((state) => state.walkIns);
  const blocks = useDemoStore((state) => state.tableBlocks);
  const createWalkIn = useDemoStore((state) => state.createWalkIn);
  const finishWalkIn = useDemoStore((state) => state.finishWalkIn);
  const blockTable = useDemoStore((state) => state.blockTable);
  const unblockTable = useDemoStore((state) => state.unblockTable);
  const createManualBooking = useDemoStore((state) => state.createManualBooking);
  const [hall, setHall] = useState<HallId>("main");
  const [selected, setSelected] = useState<TableAvailability | undefined>();
  const [manualOpen, setManualOpen] = useState(false);
  const nowDate = new Date().toISOString().slice(0, 10);
  const time = "19:00";
  const activeWalkIn = selected ? walkIns.find((walkIn) => walkIn.active && walkIn.tableId === selected.table.id) : undefined;
  const selectedBooking = selected ? bookings.find((booking) => booking.status === "Arrived" && booking.tableId === selected.table.id) : undefined;
  return (
    <div className="grid gap-6">
      <StaffTitle title="Карта зала" text="Рабочие состояния столов: Free, OccupiedByReservation, OccupiedByWalkIn, Unavailable." />
      <div className="flex gap-2 overflow-x-auto">
        {halls.map((item) => <Button key={item.id} variant={hall === item.id ? "primary" : "secondary"} onClick={() => { setHall(item.id); setSelected(undefined); }}>{item.name}</Button>)}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <FloorMap hall={hall} date={nowDate} time={time} partySize={4} bookings={bookings} blocks={blocks} walkIns={walkIns} onSelect={setSelected} selectedTableId={selected?.table.id} staffMode />
        <Card className="grid gap-4 p-5">
          <h2 className="font-display text-3xl font-bold text-forest">{selected ? `Стол ${selected.table.number}` : "Выберите стол"}</h2>
          {selected ? (
            <>
              <p className="text-sm font-semibold text-[#675f55]">{selected.reason}</p>
              <div className="grid gap-2 text-sm">
                <span>Состояние: <b>{selected.currentState}</b></span>
                <span>Зона: <b>{selected.table.zone}</b></span>
                <span>Вместимость: <b>{selected.table.maxCapacity}</b></span>
                <span>Следующая бронь: <b>{bookings.find((booking) => booking.tableId === selected.table.id && booking.status === "Confirmed")?.time ?? "нет"}</b></span>
              </div>
              {selected.currentState === "Free" ? (
                <div className="grid gap-2">
                  <Button onClick={() => createWalkIn(selected.table.id, Math.min(4, selected.table.maxCapacity))}><Plus className="h-4 w-4" /> Посадить walk-in</Button>
                  <Button variant="secondary" onClick={() => setManualOpen(true)}>Создать ручную бронь</Button>
                  <Button variant="danger" onClick={() => blockTable(selected.table.id, "ремонт", "manual")}>Сделать недоступным</Button>
                </div>
              ) : null}
              {activeWalkIn ? <Button onClick={() => finishWalkIn(activeWalkIn.id)}>Гости ушли</Button> : null}
              {selectedBooking ? <p className="rounded-xl bg-mint p-3 text-sm font-bold">Сейчас за столом: {selectedBooking.guestName}</p> : null}
              {selected.currentState === "Unavailable" ? <Button variant="secondary" onClick={() => unblockTable(selected.table.id)}>Вернуть в доступные</Button> : null}
              {manualOpen ? <ManualBookingForm table={selected} onClose={() => setManualOpen(false)} onCreate={createManualBooking} /> : null}
            </>
          ) : <p className="text-sm text-[#70675d]">После выбора стола здесь появятся действия Staff.</p>}
        </Card>
      </div>
    </div>
  );
}

function StaffBookingRow({ booking, details = false }: { booking: Booking; details?: boolean }) {
  const setStatus = useDemoStore((state) => state.setStatus);
  const [note, setNote] = useState(booking.internalNote ?? "");
  const updateBookingPatch = useDemoStore((state) => state.updateBookingPatch);
  return (
    <Card className="p-4 shadow-none">
      <div className="grid gap-4 xl:grid-cols-[120px_1fr_auto]">
        <div>
          <p className="text-2xl font-black text-forest">{booking.time}</p>
          <Badge tone={booking.status === "Confirmed" ? "green" : booking.status.includes("Cancelled") ? "danger" : "gold"}>{statusLabels[booking.status]}</Badge>
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold text-forest">{booking.guestName} · {booking.partySize} гостя</h3>
          <p className="text-sm text-[#6b6258]">{booking.guestPhone} · стол {booking.tableNumber} · {booking.hall}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {booking.guestDetails.allergies ? <Badge tone="danger">Аллергия: {booking.guestDetails.allergies}</Badge> : null}
            {booking.guestDetails.occasion ? <Badge tone="gold">{booking.guestDetails.occasion}</Badge> : null}
            {booking.guestDetails.wishes ? <Badge>{booking.guestDetails.wishes}</Badge> : null}
          </div>
          {details ? (
            <div className="mt-4 grid gap-3">
              <Field label="Внутренняя заметка ресторана">
                <input className={inputClass} value={note} onChange={(event) => setNote(event.target.value)} onBlur={() => updateBookingPatch(booking.id, { internalNote: note })} placeholder="Например, постоянный гость" />
              </Field>
              <div className="grid gap-2 rounded-xl border border-line bg-white p-3 text-sm">
                <b>Данные гостя</b>
                <span>Аллергии: {booking.guestDetails.allergies || "нет"}</span>
                <span>Повод: {booking.guestDetails.occasion || "не указан"}</span>
                <span>Пожелания: {booking.guestDetails.wishes || "нет"}</span>
              </div>
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap items-start gap-2 xl:justify-end">
          <Button variant="secondary" onClick={() => setStatus(booking.id, "Arrived")}>Arrived</Button>
          <Button variant="secondary" onClick={() => setStatus(booking.id, "Completed")}>Completed</Button>
          <Button variant="secondary" onClick={() => setStatus(booking.id, "NoShow")}>NoShow</Button>
          <Button variant="danger" onClick={() => setStatus(booking.id, "CancelledByRestaurant")}><XCircle className="h-4 w-4" /> Cancel</Button>
        </div>
      </div>
    </Card>
  );
}

function ManualBookingForm({ table, onClose, onCreate }: { table: TableAvailability; onClose: () => void; onCreate: ReturnType<typeof useDemoStore.getState>["createManualBooking"] }) {
  const [guestName, setGuestName] = useState("Гость Staff");
  const [guestPhone, setGuestPhone] = useState("+7 701 222 22 22");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState("20:30");
  const [partySize, setPartySize] = useState(2);
  const [allergies, setAllergies] = useState("");
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <h3 className="font-display text-2xl font-bold text-forest">Ручная бронь</h3>
      <div className="mt-3 grid gap-3">
        <Field label="Имя"><input className={inputClass} value={guestName} onChange={(event) => setGuestName(event.target.value)} /></Field>
        <Field label="Телефон"><input className={inputClass} value={guestPhone} onChange={(event) => setGuestPhone(event.target.value)} /></Field>
        <div className="grid grid-cols-3 gap-2">
          <Field label="Дата"><input className={inputClass} type="date" value={date} onChange={(event) => setDate(event.target.value)} /></Field>
          <Field label="Время"><input className={inputClass} value={time} onChange={(event) => setTime(event.target.value)} /></Field>
          <Field label="Гости"><input className={inputClass} type="number" min={1} value={partySize} onChange={(event) => setPartySize(Number(event.target.value))} /></Field>
        </div>
        <Field label="Аллергия"><input className={inputClass} value={allergies} onChange={(event) => setAllergies(event.target.value)} /></Field>
        <Button onClick={() => { onCreate({ date, time, partySize, hall: table.table.hall, tableId: table.table.id, tableNumber: table.table.number, guestName, guestPhone, guestDetails: { allergies }, source: "Phone" }); onClose(); }}>Создать бронь</Button>
      </div>
    </div>
  );
}

function Kpi({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return <Card className="p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-mint text-forest [&_svg]:h-5 [&_svg]:w-5">{icon}</span><p className="mt-4 text-3xl font-black text-forest">{value}</p><p className="text-sm font-bold text-[#6a6258]">{label}</p></Card>;
}

function StaffTitle({ title, text }: { title: string; text: string }) {
  return <div><p className="text-sm font-extrabold uppercase tracking-[0.08em] text-gold">Staff Web · Nomad</p><h1 className="font-display text-5xl font-bold text-forest">{title}</h1><p className="mt-2 text-[#6a6258]">{text}</p></div>;
}
