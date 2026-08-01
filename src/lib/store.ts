"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { restaurants } from "@/lib/demo-data";
import {
  blockTable,
  cancelBooking,
  createBooking as createBookingLogic,
  createWalkIn as createWalkInLogic,
  endWalkIn,
  markArrived,
  markCompleted,
  markNoShow,
  seedBookings,
  unblockTable,
  updateBooking
} from "@/lib/booking-logic";
import type { Booking, BookingGuestDetails, BookingStatus, Locale, TableBlock, User, WalkIn } from "@/lib/types";

type BookingDraft = {
  date: string;
  partySize: number;
  time: string;
  hall: "main" | "terrace" | "vip";
  tableId?: string;
};

type DemoStore = {
  locale: Locale;
  user?: User;
  staffLoggedIn: boolean;
  favorites: string[];
  bookings: Booking[];
  walkIns: WalkIn[];
  tableBlocks: TableBlock[];
  draft: BookingDraft;
  conflictNextBooking: boolean;
  setLocale: (locale: Locale) => void;
  setDraft: (patch: Partial<BookingDraft>) => void;
  toggleFavorite: (restaurantId: string) => void;
  createGuestBooking: (guestName: string, guestPhone: string) => { booking?: Booking; error?: string };
  updateGuestDetails: (bookingId: string, details: BookingGuestDetails) => void;
  updateBookingPatch: (bookingId: string, patch: Partial<Booking> & { guestDetails?: BookingGuestDetails }) => void;
  setStatus: (bookingId: string, status: BookingStatus) => void;
  cancelGuestBooking: (bookingId: string) => void;
  staffLogin: (username: string, password: string) => boolean;
  staffDemoLogin: () => void;
  staffLogout: () => void;
  createWalkIn: (tableId: string, partySize: number, guestName?: string, guestPhone?: string) => void;
  finishWalkIn: (walkInId: string) => void;
  createManualBooking: (booking: Omit<Booking, "id" | "restaurantId" | "restaurantName" | "status" | "createdAt" | "updatedAt" | "history">) => void;
  blockTable: (tableId: string, reason: string, mode: TableBlock["mode"]) => void;
  unblockTable: (tableId: string) => void;
  simulateConflictOnce: () => void;
  resetDemoData: () => void;
};

const today = new Date().toISOString().slice(0, 10);

const initialDraft: BookingDraft = {
  date: today,
  partySize: 4,
  time: "19:00",
  hall: "main",
  tableId: "t102"
};

export const useDemoStore = create<DemoStore>()(
  persist(
    (set, get) => ({
      locale: "ru",
      staffLoggedIn: false,
      favorites: ["nomad"],
      bookings: seedBookings(),
      walkIns: [],
      tableBlocks: [],
      draft: initialDraft,
      conflictNextBooking: false,
      setLocale: (locale) => set({ locale }),
      setDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
      toggleFavorite: (restaurantId) =>
        set((state) => ({
          favorites: state.favorites.includes(restaurantId)
            ? state.favorites.filter((id) => id !== restaurantId)
            : [...state.favorites, restaurantId]
        })),
      createGuestBooking: (guestName, guestPhone) => {
        const state = get();
        const draft = state.draft;
        if (!draft.tableId) return { error: "Выберите стол" };
        if (state.conflictNextBooking) {
          set({ conflictNextBooking: false });
          return { error: "Этот стол только что забронировали. Выберите другой подходящий стол." };
        }
        const result = createBookingLogic({
          date: draft.date,
          time: draft.time,
          partySize: draft.partySize,
          hall: draft.hall,
          tableId: draft.tableId,
          guestName,
          guestPhone,
          bookings: state.bookings,
          blocks: state.tableBlocks,
          walkIns: state.walkIns
        });
        if (result.booking) {
          set((current) => ({
            user: { name: guestName, phone: guestPhone },
            bookings: [result.booking as Booking, ...current.bookings]
          }));
        }
        return result;
      },
      updateGuestDetails: (bookingId, details) =>
        set((state) => ({
          bookings: updateBooking(state.bookings, bookingId, { guestDetails: details })
        })),
      updateBookingPatch: (bookingId, patch) =>
        set((state) => ({
          bookings: updateBooking(state.bookings, bookingId, patch)
        })),
      setStatus: (bookingId, status) =>
        set((state) => ({
          bookings:
            status === "Arrived"
              ? markArrived(state.bookings, bookingId)
              : status === "Completed"
                ? markCompleted(state.bookings, bookingId)
                : status === "NoShow"
                  ? markNoShow(state.bookings, bookingId)
                  : status === "CancelledByRestaurant"
                    ? cancelBooking(state.bookings, bookingId, true)
                    : updateBooking(state.bookings, bookingId, { status })
        })),
      cancelGuestBooking: (bookingId) =>
        set((state) => ({
          bookings: cancelBooking(state.bookings, bookingId)
        })),
      staffLogin: (username, password) => {
        const ok = username === "host" && password === "demo123";
        if (ok) set({ staffLoggedIn: true });
        return ok;
      },
      staffDemoLogin: () => set({ staffLoggedIn: true }),
      staffLogout: () => set({ staffLoggedIn: false }),
      createWalkIn: (tableId, partySize, guestName, guestPhone) => {
        const table = restaurants.find((restaurant) => restaurant.id === "nomad")?.tables?.find((item) => item.id === tableId);
        if (!table) return;
        set((state) => ({ walkIns: [createWalkInLogic(table, partySize, guestName, guestPhone), ...state.walkIns] }));
      },
      finishWalkIn: (walkInId) => set((state) => ({ walkIns: endWalkIn(state.walkIns, walkInId) })),
      createManualBooking: (bookingInput) => {
        const now = new Date().toISOString();
        const booking: Booking = {
          ...bookingInput,
          id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
          restaurantId: "nomad",
          restaurantName: "Nomad",
          status: "Confirmed",
          createdAt: now,
          updatedAt: now,
          history: [{ status: "Confirmed", at: now, note: "Ручная бронь Staff" }]
        };
        set((state) => ({ bookings: [booking, ...state.bookings] }));
      },
      blockTable: (tableId, reason, mode) => set((state) => ({ tableBlocks: [blockTable(tableId, reason, mode), ...state.tableBlocks] })),
      unblockTable: (tableId) => set((state) => ({ tableBlocks: unblockTable(state.tableBlocks, tableId) })),
      simulateConflictOnce: () => set({ conflictNextBooking: true }),
      resetDemoData: () =>
        set({
          user: undefined,
          staffLoggedIn: false,
          favorites: ["nomad"],
          bookings: seedBookings(),
          walkIns: [],
          tableBlocks: [],
          draft: initialDraft,
          conflictNextBooking: false,
          locale: "ru"
        })
    }),
    { name: "dastarkhan-demo-store" }
  )
);
