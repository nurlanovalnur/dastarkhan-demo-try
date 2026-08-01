"use client";

import { addDays, differenceInCalendarDays, format, getDay } from "date-fns";
import { ru } from "date-fns/locale";
import { AlertTriangle, Calendar, CheckCircle2, Clock, Phone, ShieldCheck, UsersRound } from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FloorMap } from "@/components/floor-map";
import { Badge, Button, Card, Field, inputClass } from "@/components/ui";
import { calculateAvailableSlots, getTableAvailability } from "@/lib/booking-logic";
import { halls } from "@/lib/demo-data";
import { useDemoStore } from "@/lib/store";
import type { TableAvailability } from "@/lib/types";

const steps = ["Дата", "Гости", "Время", "Стол", "Подтверждение"];

export function BookingFlow() {
  const router = useRouter();
  const draft = useDemoStore((state) => state.draft);
  const setDraft = useDemoStore((state) => state.setDraft);
  const bookings = useDemoStore((state) => state.bookings);
  const blocks = useDemoStore((state) => state.tableBlocks);
  const walkIns = useDemoStore((state) => state.walkIns);
  const createGuestBooking = useDemoStore((state) => state.createGuestBooking);
  const simulateConflictOnce = useDemoStore((state) => state.simulateConflictOnce);
  const [step, setStep] = useState(0);
  const [selectedInfo, setSelectedInfo] = useState<TableAvailability | undefined>();
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [dateError, setDateError] = useState("");
  const [busy, setBusy] = useState(false);

  const slots = useMemo(() => calculateAvailableSlots(draft.date, draft.partySize, bookings, blocks, walkIns), [draft.date, draft.partySize, bookings, blocks, walkIns]);
  const selectedTable = useMemo(() => getTableAvailability(draft.hall, draft.date, draft.time, draft.partySize, bookings, blocks, walkIns).find((item) => item.table.id === draft.tableId), [draft, bookings, blocks, walkIns]);

  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, index) => addDays(today, index));
  const maxDate = format(addDays(today, 21), "yyyy-MM-dd");
  const minDate = format(today, "yyyy-MM-dd");
  const canNext = step === 0 ? Boolean(draft.date) && isDateAvailable(draft.date) : step === 1 ? draft.partySize < 9 : step === 2 ? Boolean(draft.time) : step === 3 ? Boolean(draft.tableId) : true;

  function isDateAvailable(value: string) {
    const date = new Date(`${value}T12:00:00`);
    const distance = differenceInCalendarDays(date, today);
    return distance >= 0 && distance <= 21 && getDay(date) !== 1;
  }

  function chooseDate(value: string) {
    if (!isDateAvailable(value)) {
      setDateError("Этот день недоступен в демо. Выберите дату в ближайшие 21 день, кроме понедельника.");
      return;
    }
    setDateError("");
    setDraft({ date: value, time: "", tableId: undefined });
  }

  function confirm() {
    setError("");
    if (otp !== "1111") {
      setError("Неверный demo OTP. Используйте код 1111.");
      return;
    }
    setBusy(true);
    const result = createGuestBooking(guestName || "Demo Guest", guestPhone || "+7 701 111 11 11");
    setBusy(false);
    if (result.error) {
      setError(result.error);
      setStep(3);
      return;
    }
    if (result.booking) router.push(`/booking/confirmed?bookingId=${encodeURIComponent(result.booking.id)}`);
  }

  return (
    <main className="container-shell py-7 md:py-9">
      <div className="mb-6 overflow-hidden rounded-[22px] border border-line bg-cream shadow-soft">
        <div className="grid md:grid-cols-[1fr_340px]">
          <div className="p-5 md:p-7">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-gold">Nomad · Алматы</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-none text-forest md:text-5xl">Бронь с выбором стола</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6c6358]">Сначала дата и гости, затем доступное время и конкретное место на карте зала.</p>
          </div>
          <div className="hidden min-h-44 md:block">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=82&sat=-20" alt="Ужин в Nomad" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.08em] text-gold">Шаг {step + 1} из {steps.length}</p>
        </div>
        <Button variant="secondary" onClick={simulateConflictOnce}>
          <AlertTriangle className="h-4 w-4" /> Симулировать конфликт
        </Button>
      </div>
      <div className="mb-7 flex gap-2 overflow-x-auto rounded-[18px] border border-line bg-[#efe6d8] p-2">
        {steps.map((label, index) => (
          <button
            key={label}
            onClick={() => index <= step && setStep(index)}
            className={`min-w-[118px] rounded-[13px] border px-3 py-2.5 text-xs font-extrabold md:min-w-0 md:flex-1 md:text-sm ${index === step ? "border-forest bg-forest text-white shadow" : index < step ? "border-[#b8cbb8] bg-mint text-forest" : "border-transparent bg-transparent text-[#7a7064]"}`}
          >
            {index + 1}. {label}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          {step === 0 ? (
            <section className="grid gap-5">
              <StepTitle icon={<Calendar />} title="Выберите дату" text="Можно выбрать быстрый день или открыть календарь. Понедельники закрыты в демо." />
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {dates.map((date, index) => {
                  const value = format(date, "yyyy-MM-dd");
                  const unavailable = !isDateAvailable(value);
                  return (
                    <button
                      key={value}
                      disabled={unavailable}
                      onClick={() => chooseDate(value)}
                      className={`rounded-[16px] border p-4 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${draft.date === value ? "border-forest bg-mint shadow-sm" : "border-line bg-[#fffdf8] hover:border-gold"}`}
                    >
                      <span className="text-sm font-extrabold text-forest">{index === 0 ? "Сегодня" : index === 1 ? "Завтра" : format(date, "EEEE", { locale: ru })}</span>
                      <span className="mt-1 block text-sm text-[#6f6559]">{format(date, "d MMMM", { locale: ru })}</span>
                      {unavailable ? <span className="mt-2 inline-flex rounded-full bg-[#eee2d2] px-2 py-1 text-[11px] font-bold text-[#786d60]">Закрыто</span> : null}
                    </button>
                  );
                })}
              </div>
              <Card className="grid gap-3 bg-[#fdf8ef] p-4 shadow-none md:grid-cols-[1fr_auto] md:items-end">
                <Field label="Другая дата">
                  <input
                    className={inputClass}
                    type="date"
                    min={minDate}
                    max={maxDate}
                    value={draft.date}
                    onChange={(event) => chooseDate(event.target.value)}
                  />
                </Field>
                <div className="rounded-[14px] border border-line bg-white px-4 py-3 text-sm font-bold text-[#675f55]">
                  Выбрано: {format(new Date(`${draft.date}T12:00:00`), "d MMMM, EEEE", { locale: ru })}
                </div>
              </Card>
              {dateError ? <p className="rounded-[14px] border border-[#e2b2a1] bg-[#fff0e8] p-3 text-sm font-bold text-[#9b3d25]">{dateError}</p> : null}
            </section>
          ) : null}
          {step === 1 ? (
            <section className="grid gap-5">
              <StepTitle icon={<UsersRound />} title="Количество гостей" text="Рекомендуемые столы подбираются по вместимости, но финальный выбор всегда за гостем." />
              <div className="flex flex-wrap gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((size) => (
                  <button
                    key={size}
                    onClick={() => setDraft({ partySize: size })}
                    className={`h-14 min-w-14 rounded-2xl border text-lg font-extrabold ${draft.partySize === size ? "border-forest bg-forest text-white" : "border-line bg-white text-forest"}`}
                  >
                    {size === 9 ? "8+" : size}
                  </button>
                ))}
              </div>
              {draft.partySize >= 9 ? (
                <div className="rounded-2xl border border-[#e3c4a8] bg-[#fff7e8] p-4">
                  <p className="font-bold text-forest">Для большой компании свяжитесь с рестораном.</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <Button variant="secondary"><Phone className="h-4 w-4" /> Позвонить</Button>
                    <Button variant="secondary">WhatsApp</Button>
                  </div>
                </div>
              ) : null}
            </section>
          ) : null}
          {step === 2 ? (
            <section className="grid gap-5">
              <StepTitle icon={<Clock />} title="Доступное время" text="Шаг слота 30 минут. Некоторые времена заняты демонстрационными бронями." />
              <div className="grid grid-cols-3 gap-3 md:grid-cols-5">
                {slots.length ? slots.map((slot) => (
                  <button
                    key={slot.time}
                    disabled={!slot.available}
                    onClick={() => setDraft({ time: slot.time })}
                    className={`rounded-2xl border px-3 py-4 text-sm font-extrabold ${draft.time === slot.time ? "border-forest bg-forest text-white" : "border-line bg-white text-forest"} disabled:bg-[#e6ded2] disabled:text-[#8d8378]`}
                    title={slot.reason}
                  >
                    {slot.time}
                  </button>
                )) : <EmptyState text="Для 9 и более гостей онлайн-слоты скрыты. Свяжитесь с рестораном." />}
              </div>
            </section>
          ) : null}
          {step === 3 ? (
            <section className="grid gap-5">
              <div className="flex gap-2 overflow-x-auto pb-1">
                {halls.map((hall) => (
                  <button
                    key={hall.id}
                    onClick={() => setDraft({ hall: hall.id, tableId: undefined })}
                    className={`min-h-11 rounded-xl border px-4 text-sm font-extrabold ${draft.hall === hall.id ? "border-forest bg-forest text-white" : "border-line bg-white text-forest"}`}
                  >
                    {hall.name}
                  </button>
                ))}
              </div>
              <FloorMap
                hall={draft.hall}
                date={draft.date}
                time={draft.time}
                partySize={draft.partySize}
                bookings={bookings}
                blocks={blocks}
                walkIns={walkIns}
                selectedTableId={draft.tableId}
                onSelect={(item) => {
                  setSelectedInfo(item);
                  if (item.available) setDraft({ tableId: item.table.id });
                }}
              />
              <SelectionPanel item={selectedInfo ?? selectedTable} date={draft.date} time={draft.time} partySize={draft.partySize} />
            </section>
          ) : null}
          {step === 4 ? (
            <section className="grid gap-5">
              <StepTitle icon={<ShieldCheck />} title="Подтверждение" text="Введите данные гостя и mock OTP. Демо-код: 1111." />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Имя">
                  <input className={inputClass} value={guestName} onChange={(event) => setGuestName(event.target.value)} placeholder="Например, Алнур" />
                </Field>
                <Field label="Телефон">
                  <input className={inputClass} value={guestPhone} onChange={(event) => setGuestPhone(event.target.value)} placeholder="+7 701 111 11 11" />
                </Field>
                <Field label="OTP" hint="Демо-код: 1111">
                  <input className={inputClass} value={otp} onChange={(event) => setOtp(event.target.value)} placeholder="1111" inputMode="numeric" />
                </Field>
              </div>
              {error ? <p className="rounded-xl border border-[#e2b2a1] bg-[#fff0e8] p-3 text-sm font-bold text-[#9b3d25]">{error}</p> : null}
              <Button onClick={confirm} disabled={busy}>
                <CheckCircle2 className="h-4 w-4" /> {busy ? "Проверяем доступность и подтверждаем бронь..." : "Подтвердить бронь"}
              </Button>
            </section>
          ) : null}
        </Card>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Card className="grid gap-4 p-5">
            <h2 className="font-display text-3xl font-bold text-forest">Итог брони</h2>
            <SummaryRow label="Ресторан" value="Nomad" />
            <SummaryRow label="Дата" value={draft.date} />
            <SummaryRow label="Время" value={draft.time || "Выберите время"} />
            <SummaryRow label="Гости" value={`${draft.partySize} гостя`} />
            <SummaryRow label="Зал" value={halls.find((hall) => hall.id === draft.hall)?.name ?? ""} />
            <SummaryRow label="Стол" value={selectedTable?.table.number ?? "Не выбран"} />
            <div className="rounded-xl border border-line bg-white p-3 text-sm leading-6 text-[#675f55]">Ориентировочная длительность: 2 часа. Бесплатная отмена до 2 часов до визита.</div>
            <div className="flex gap-2">
              <Button variant="secondary" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))}>Назад</Button>
              {step < 4 ? <Button className="flex-1" disabled={!canNext} onClick={() => setStep((value) => Math.min(4, value + 1))}>Продолжить</Button> : null}
            </div>
          </Card>
        </aside>
      </div>
    </main>
  );
}

function StepTitle({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-mint text-forest [&_svg]:h-5 [&_svg]:w-5">{icon}</span>
      <div>
        <h2 className="font-display text-3xl font-bold text-forest">{title}</h2>
        <p className="text-sm leading-6 text-[#71675c]">{text}</p>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-line pb-2 text-sm">
      <span className="font-semibold text-[#756b60]">{label}</span>
      <span className="font-extrabold text-ink">{value}</span>
    </div>
  );
}

function SelectionPanel({ item, date, time, partySize }: { item?: TableAvailability; date: string; time: string; partySize: number }) {
  if (!item) return <EmptyState text="Выберите стол на карте, чтобы увидеть детали." />;
  return (
    <div className={`rounded-2xl border p-4 ${item.available ? "border-[#b9d0bf] bg-mint" : "border-[#e1c5b9] bg-[#fff3eb]"}`}>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-2xl font-bold text-forest">Стол {item.table.number}</h3>
        {item.recommended ? <Badge tone="gold">Рекомендуем</Badge> : null}
        {!item.available ? <Badge tone="danger">Недоступен</Badge> : null}
      </div>
      <p className="mt-2 text-sm font-semibold text-[#5f574d]">{item.reason}</p>
      <p className="mt-2 text-sm text-[#6d6258]">
        {item.table.zone} · до {item.table.maxCapacity} гостей · {date} · {time} · выбранная компания: {partySize}
      </p>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-sm font-semibold text-[#766c60]">{text}</div>;
}
