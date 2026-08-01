import { addHours, formatISO, isSameDay, parseISO } from "date-fns";
import { initialBookings, nomadTables } from "@/lib/demo-data";
import type {
  Booking,
  BookingGuestDetails,
  BookingStatus,
  HallId,
  SlotAvailability,
  Table,
  TableAvailability,
  TableBlock,
  TableCurrentState,
  WalkIn
} from "@/lib/types";

export const slotTimes = ["17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export const activeBookingStatuses: BookingStatus[] = ["Confirmed", "Arrived"];

export function seedBookings(): Booking[] {
  return initialBookings.map((booking) => ({ ...booking, guestDetails: { ...booking.guestDetails }, history: [...booking.history] }));
}

export function calculateAvailableSlots(date: string, partySize: number, bookings: Booking[], blocks: TableBlock[], walkIns: WalkIn[]): SlotAvailability[] {
  if (partySize >= 9) return [];
  return slotTimes.map((time) => {
    const suitable = getSuitableTables(partySize, nomadTables);
    const hasTable = suitable.some((table) => isTableAvailable(table, date, time, bookings, blocks, walkIns));
    return {
      time,
      available: hasTable,
      reason: hasTable ? undefined : "На это время нет подходящих столов"
    };
  });
}

export function getSuitableTables(partySize: number, tables: Table[] = nomadTables): Table[] {
  return tables.filter((table) => table.maxCapacity >= partySize && (!table.minPartySize || partySize >= table.minPartySize));
}

export function getRecommendedTables(partySize: number, tables: Table[] = nomadTables): Table[] {
  return getSuitableTables(partySize, tables)
    .slice()
    .sort((a, b) => a.maxCapacity - partySize - (b.maxCapacity - partySize))
    .slice(0, 3);
}

export function isTableAvailable(table: Table, date: string, time: string, bookings: Booking[], blocks: TableBlock[], walkIns: WalkIn[]): boolean {
  if (table.baseUnavailableReason) return false;
  if (blocks.some((block) => block.tableId === table.id)) return false;
  if (walkIns.some((walkIn) => walkIn.active && walkIn.tableId === table.id)) return false;
  return !bookings.some(
    (booking) =>
      activeBookingStatuses.includes(booking.status) &&
      booking.tableId === table.id &&
      booking.date === date &&
      booking.time === time
  );
}

export function getTableCurrentState(table: Table, date: string, time: string, bookings: Booking[], blocks: TableBlock[], walkIns: WalkIn[]): TableCurrentState {
  if (table.baseUnavailableReason || blocks.some((block) => block.tableId === table.id)) return "Unavailable";
  if (walkIns.some((walkIn) => walkIn.active && walkIn.tableId === table.id)) return "OccupiedByWalkIn";
  if (
    bookings.some(
      (booking) =>
        activeBookingStatuses.includes(booking.status) &&
        booking.tableId === table.id &&
        booking.date === date &&
        booking.time === time
    )
  ) {
    return "OccupiedByReservation";
  }
  return "Free";
}

export function getTableAvailability(
  hall: HallId,
  date: string,
  time: string,
  partySize: number,
  bookings: Booking[],
  blocks: TableBlock[],
  walkIns: WalkIn[]
): TableAvailability[] {
  const recommended = new Set(getRecommendedTables(partySize).map((table) => table.id));
  return nomadTables
    .filter((table) => table.hall === hall)
    .map((table) => {
      const state = getTableCurrentState(table, date, time, bookings, blocks, walkIns);
      const capacityOk = table.maxCapacity >= partySize && (!table.minPartySize || partySize >= table.minPartySize);
      const available = state === "Free" && capacityOk;
      let reason = "Свободен для выбранного времени";
      if (!capacityOk) reason = table.minPartySize && partySize < table.minPartySize ? `Подходит для компаний от ${table.minPartySize} гостей` : "Не подходит по вместимости";
      if (state === "OccupiedByReservation") reason = "Уже забронирован на выбранное время";
      if (state === "OccupiedByWalkIn") reason = "Сейчас занят walk-in гостями";
      if (state === "Unavailable") reason = table.baseUnavailableReason || blocks.find((block) => block.tableId === table.id)?.reason || "Стол временно недоступен";
      return {
        table,
        available,
        recommended: available && recommended.has(table.id),
        reason,
        currentState: state
      };
    });
}

export function createBooking(input: {
  date: string;
  time: string;
  partySize: number;
  hall: HallId;
  tableId: string;
  guestName: string;
  guestPhone: string;
  bookings: Booking[];
  blocks: TableBlock[];
  walkIns: WalkIn[];
}): { booking?: Booking; error?: string } {
  const table = nomadTables.find((item) => item.id === input.tableId);
  if (!table) return { error: "Стол не найден" };
  if (!isTableAvailable(table, input.date, input.time, input.bookings, input.blocks, input.walkIns)) {
    return { error: "Этот стол только что забронировали. Выберите другой подходящий стол." };
  }
  const now = new Date().toISOString();
  const booking: Booking = {
    id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
    restaurantId: "nomad",
    restaurantName: "Nomad",
    date: input.date,
    time: input.time,
    partySize: input.partySize,
    hall: input.hall,
    tableId: table.id,
    tableNumber: table.number,
    guestName: input.guestName,
    guestPhone: input.guestPhone,
    status: "Confirmed",
    guestDetails: {},
    source: "Guest",
    createdAt: now,
    updatedAt: now,
    history: [{ status: "Confirmed", at: now, note: "Бронь создана гостем" }]
  };
  return { booking };
}

export function updateBooking(bookings: Booking[], bookingId: string, patch: Partial<Booking> & { guestDetails?: BookingGuestDetails }): Booking[] {
  const now = new Date().toISOString();
  return bookings.map((booking) =>
    booking.id === bookingId
      ? {
          ...booking,
          ...patch,
          guestDetails: { ...booking.guestDetails, ...patch.guestDetails },
          updatedAt: now
        }
      : booking
  );
}

export function setBookingStatus(bookings: Booking[], bookingId: string, status: BookingStatus, note: string): Booking[] {
  const now = new Date().toISOString();
  return bookings.map((booking) =>
    booking.id === bookingId
      ? {
          ...booking,
          status,
          updatedAt: now,
          history: [...booking.history, { status, at: now, note }]
        }
      : booking
  );
}

export const cancelBooking = (bookings: Booking[], id: string, byRestaurant = false) =>
  setBookingStatus(bookings, id, byRestaurant ? "CancelledByRestaurant" : "CancelledByUser", byRestaurant ? "Отменено рестораном" : "Отменено гостем");

export const markArrived = (bookings: Booking[], id: string) => setBookingStatus(bookings, id, "Arrived", "Гости пришли");
export const markCompleted = (bookings: Booking[], id: string) => setBookingStatus(bookings, id, "Completed", "Визит завершен");
export const markNoShow = (bookings: Booking[], id: string) => setBookingStatus(bookings, id, "NoShow", "Гости не пришли");

export function createWalkIn(table: Table, partySize: number, guestName?: string, guestPhone?: string): WalkIn {
  const now = new Date();
  return {
    id: `WI-${Math.floor(1000 + Math.random() * 9000)}`,
    tableId: table.id,
    tableNumber: table.number,
    hall: table.hall,
    partySize,
    guestName,
    guestPhone,
    startedAt: now.toISOString(),
    plannedEndAt: formatISO(addHours(now, 2)),
    active: true
  };
}

export function endWalkIn(walkIns: WalkIn[], id: string): WalkIn[] {
  return walkIns.map((walkIn) => (walkIn.id === id ? { ...walkIn, active: false } : walkIn));
}

export function blockTable(tableId: string, reason: string, mode: TableBlock["mode"]): TableBlock {
  return {
    id: `BL-${Math.floor(1000 + Math.random() * 9000)}`,
    tableId,
    reason,
    mode,
    createdAt: new Date().toISOString()
  };
}

export function unblockTable(blocks: TableBlock[], tableId: string): TableBlock[] {
  return blocks.filter((block) => block.tableId !== tableId);
}

export function isToday(date: string): boolean {
  return isSameDay(parseISO(date), new Date());
}
