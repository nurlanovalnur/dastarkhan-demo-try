import type { BookingStatus, Locale } from "@/lib/types";

export const dictionaries: Record<Locale, Record<string, string>> = {
  ru: {
    restaurants: "Рестораны",
    bookings: "Мои бронирования",
    favorites: "Избранное",
    forRestaurants: "Для ресторанов",
    profile: "Профиль",
    bookTable: "Забронировать стол",
    findRestaurant: "Найти ресторан",
    confirmed: "Бронь подтверждена",
    staff: "Staff Demo",
    support: "Поддержка",
    privacy: "Privacy",
    terms: "Terms"
  },
  kk: {
    restaurants: "Мейрамханалар",
    bookings: "Броньдарым",
    favorites: "Таңдаулылар",
    forRestaurants: "Мейрамханаларға",
    profile: "Профиль",
    bookTable: "Үстел брондау",
    findRestaurant: "Мейрамхана табу",
    confirmed: "Бронь расталды",
    staff: "Staff Demo",
    support: "Қолдау",
    privacy: "Құпиялылық",
    terms: "Шарттар"
  },
  en: {
    restaurants: "Restaurants",
    bookings: "My Bookings",
    favorites: "Favorites",
    forRestaurants: "For Restaurants",
    profile: "Profile",
    bookTable: "Book a Table",
    findRestaurant: "Find Restaurant",
    confirmed: "Booking confirmed",
    staff: "Staff Demo",
    support: "Support",
    privacy: "Privacy",
    terms: "Terms"
  }
};

export const statusLabels: Record<BookingStatus, string> = {
  Confirmed: "Подтверждена",
  Arrived: "Гости пришли",
  Completed: "Завершена",
  NoShow: "No-show",
  CancelledByUser: "Отменена гостем",
  CancelledByRestaurant: "Отменена рестораном"
};

export function t(locale: Locale, key: string): string {
  return dictionaries[locale][key] ?? dictionaries.ru[key] ?? key;
}

export const localeNames: Record<Locale, string> = {
  ru: "RU",
  kk: "KZ",
  en: "EN"
};
