export type Locale = "ru" | "kk" | "en";

export type BookingStatus =
  | "Confirmed"
  | "Arrived"
  | "Completed"
  | "NoShow"
  | "CancelledByUser"
  | "CancelledByRestaurant";

export type TableCurrentState =
  | "Free"
  | "OccupiedByReservation"
  | "OccupiedByWalkIn"
  | "Unavailable";

export type HallId = "main" | "terrace" | "vip";

export type TableShape = "round" | "square" | "rectangle";

export type RestaurantImage = {
  id: string;
  url: string;
  alt: string;
};

export type Table = {
  id: string;
  number: string;
  hall: HallId;
  zone: string;
  shape: TableShape;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  maxCapacity: number;
  minPartySize?: number;
  baseUnavailableReason?: string;
};

export type Hall = {
  id: HallId;
  name: string;
  description: string;
};

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
};

export type MenuCategory = {
  id: string;
  name: string;
  items: MenuItem[];
};

export type RestaurantEvent = {
  id: string;
  title: string;
  dateLabel: string;
  description: string;
};

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  cuisine: string;
  area: string;
  address: string;
  phone: string;
  averageCheck: number;
  rating: number;
  tags: string[];
  description: string;
  hours: string;
  images: RestaurantImage[];
  halls?: Hall[];
  tables?: Table[];
  menu?: MenuCategory[];
  events?: RestaurantEvent[];
  hasBooking: boolean;
};

export type BookingGuestDetails = {
  allergies?: string;
  occasion?: string;
  wishes?: string;
  accessibility?: string;
  comment?: string;
};

export type Booking = {
  id: string;
  restaurantId: string;
  restaurantName: string;
  date: string;
  time: string;
  partySize: number;
  hall: HallId;
  tableId: string;
  tableNumber: string;
  guestName: string;
  guestPhone: string;
  status: BookingStatus;
  guestDetails: BookingGuestDetails;
  internalNote?: string;
  source: "Guest" | "Phone" | "WhatsApp" | "Instagram" | "WalkIn" | "InPerson";
  createdAt: string;
  updatedAt: string;
  history: Array<{
    status: BookingStatus;
    at: string;
    note: string;
  }>;
};

export type User = {
  name: string;
  phone: string;
};

export type StaffUser = {
  username: string;
  name: string;
  restaurantId: string;
};

export type TableBlock = {
  id: string;
  tableId: string;
  reason: string;
  mode: "now" | "demoPeriod" | "manual";
  createdAt: string;
};

export type WalkIn = {
  id: string;
  tableId: string;
  tableNumber: string;
  hall: HallId;
  partySize: number;
  guestName?: string;
  guestPhone?: string;
  startedAt: string;
  plannedEndAt: string;
  active: boolean;
};

export type SlotAvailability = {
  time: string;
  available: boolean;
  reason?: string;
};

export type TableAvailability = {
  table: Table;
  available: boolean;
  recommended: boolean;
  reason: string;
  currentState: TableCurrentState;
};
