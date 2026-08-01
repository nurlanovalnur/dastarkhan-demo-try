import type { Hall, Restaurant, Table } from "@/lib/types";

const image = (id: string, query: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=82&${query}`;

export const halls: Hall[] = [
  { id: "main", name: "Основной зал", description: "Теплый зал с видом на открытую кухню." },
  { id: "terrace", name: "Терраса", description: "Зеленая терраса для спокойного ужина." },
  { id: "vip", name: "VIP-зал", description: "Приватная зона для камерных встреч." }
];

export const nomadTables: Table[] = [
  { id: "t101", number: "101", hall: "main", zone: "У окна", shape: "square", x: 14, y: 18, width: 10, height: 10, maxCapacity: 2 },
  { id: "t102", number: "102", hall: "main", zone: "Центр зала", shape: "rectangle", x: 39, y: 16, width: 14, height: 10, maxCapacity: 4 },
  { id: "t103", number: "103", hall: "main", zone: "У окна", shape: "square", x: 68, y: 18, width: 10, height: 10, maxCapacity: 2 },
  { id: "t104", number: "104", hall: "main", zone: "Тихий угол", shape: "square", x: 14, y: 38, width: 10, height: 10, maxCapacity: 2 },
  { id: "t105", number: "105", hall: "main", zone: "Тихий угол", shape: "square", x: 14, y: 55, width: 10, height: 10, maxCapacity: 2 },
  { id: "t106", number: "106", hall: "main", zone: "У входа", shape: "square", x: 14, y: 73, width: 10, height: 10, maxCapacity: 2 },
  { id: "t107", number: "107", hall: "main", zone: "Правая галерея", shape: "square", x: 82, y: 41, width: 10, height: 10, maxCapacity: 2 },
  { id: "t108", number: "108", hall: "main", zone: "Правая галерея", shape: "square", x: 82, y: 60, width: 10, height: 10, maxCapacity: 2, baseUnavailableReason: "Стол временно недоступен" },
  { id: "t201", number: "201", hall: "main", zone: "Центр зала", shape: "round", x: 48, y: 42, width: 14, height: 14, maxCapacity: 6, minPartySize: 3 },
  { id: "t202", number: "202", hall: "main", zone: "Центр зала", shape: "round", x: 48, y: 66, width: 14, height: 14, maxCapacity: 6, minPartySize: 3 },
  { id: "t301", number: "301", hall: "vip", zone: "VIP-зал", shape: "square", x: 21, y: 48, width: 12, height: 12, maxCapacity: 4 },
  { id: "t302", number: "302", hall: "vip", zone: "VIP-зал", shape: "rectangle", x: 46, y: 47, width: 16, height: 12, maxCapacity: 6, minPartySize: 3 },
  { id: "t303", number: "303", hall: "vip", zone: "VIP-зал", shape: "square", x: 73, y: 48, width: 12, height: 12, maxCapacity: 4 },
  { id: "t401", number: "401", hall: "terrace", zone: "Терраса", shape: "round", x: 19, y: 55, width: 12, height: 12, maxCapacity: 2 },
  { id: "t402", number: "402", hall: "terrace", zone: "Терраса", shape: "round", x: 40, y: 52, width: 13, height: 13, maxCapacity: 4 },
  { id: "t403", number: "403", hall: "terrace", zone: "Терраса", shape: "round", x: 62, y: 55, width: 13, height: 13, maxCapacity: 4 },
  { id: "t404", number: "404", hall: "terrace", zone: "Терраса", shape: "round", x: 80, y: 55, width: 13, height: 13, maxCapacity: 4 }
];

export const restaurants: Restaurant[] = [
  {
    id: "nomad",
    slug: "nomad",
    name: "Nomad",
    cuisine: "Современная казахская кухня",
    area: "Медеу",
    address: "проспект Абая 150/230, Алматы",
    phone: "+7 701 555 24 24",
    averageCheck: 18000,
    rating: 4.8,
    tags: ["Казахская кухня", "VIP", "Терраса", "Живая музыка"],
    description:
      "Nomad соединяет казахские вкусы, теплую посадку и современный сервис. Здесь удобно выбрать стол у окна, на террасе или в приватном VIP-зале.",
    hours: "Сегодня 12:00-23:30",
    images: [
      { id: "n1", url: image("photo-1552566626-52f8b828add9", "sat=-12"), alt: "Теплый зал ресторана Nomad" },
      { id: "n2", url: image("photo-1517248135467-4c7edcad34c4", "sat=-18"), alt: "Столы у окна в Nomad" },
      { id: "n3", url: image("photo-1559339352-11d035aa65de", "sat=-20"), alt: "Ужин при свечах в Nomad" }
    ],
    halls,
    tables: nomadTables,
    menu: [
      {
        id: "starters",
        name: "Начало",
        items: [
          { id: "qurt", name: "Курт с печеной свеклой", description: "Сливочный курт, свекла, зелень и ореховое масло.", price: 3900 },
          { id: "salad", name: "Салат с кониной", description: "Тонкая конина, яблоко, руккола и мягкая горчица.", price: 5200 }
        ]
      },
      {
        id: "mains",
        name: "Основное",
        items: [
          { id: "besh", name: "Бешбармак Nomad", description: "Домашнее тесто, ягненок, казы и прозрачный сорпа.", price: 8900 },
          { id: "fish", name: "Форель с тары", description: "Форель, тары, лимонное масло и сезонные овощи.", price: 7600 }
        ]
      },
      {
        id: "desserts",
        name: "Десерты",
        items: [
          { id: "bal", name: "Балкаймак тарт", description: "Теплый тарт, балкаймак и цветочная соль.", price: 3400 },
          { id: "tea", name: "Чайный сет", description: "Черный чай, баурсаки и домашнее варенье.", price: 4200 }
        ]
      }
    ],
    events: [
      { id: "today-dombyra", title: "Домбра-сет у камина", dateLabel: "Сегодня, 20:00", description: "Небольшой акустический сет без билетов и доплат." },
      { id: "sunday-brunch", title: "Воскресный семейный обед", dateLabel: "Воскресенье, 13:00", description: "Спокойная посадка для семей и больших столов." }
    ],
    hasBooking: true
  },
  {
    id: "zhetysu",
    slug: "zhetysu-garden",
    name: "Zhetysu Garden",
    cuisine: "Европейская и азиатская кухня",
    area: "Бостандык",
    address: "ул. Жандосова 58, Алматы",
    phone: "+7 701 555 18 18",
    averageCheck: 14000,
    rating: 4.7,
    tags: ["Терраса", "Семейный ужин", "Завтрак"],
    description: "Зеленый ресторан для семейных ужинов, поздних завтраков и спокойных встреч.",
    hours: "08:00-23:00",
    images: [{ id: "z1", url: image("photo-1414235077428-338989a2e8c0", "sat=-15"), alt: "Интерьер Zhetysu Garden" }],
    hasBooking: false
  },
  {
    id: "sary",
    slug: "sary-arqa",
    name: "Sary-Arqa",
    cuisine: "Авторская казахская кухня",
    area: "Самал",
    address: "ул. Достык 97, Алматы",
    phone: "+7 701 555 19 19",
    averageCheck: 22000,
    rating: 4.9,
    tags: ["Fine Dining", "VIP", "Деловой ужин"],
    description: "Камерный fine dining с казахскими продуктами и тихой атмосферой.",
    hours: "17:00-00:00",
    images: [{ id: "s1", url: image("photo-1551218808-94e220e084d2", "sat=-12"), alt: "Зал Sary-Arqa" }],
    hasBooking: false
  },
  {
    id: "atelier",
    slug: "atelier",
    name: "Atelier",
    cuisine: "Современная европейская кухня",
    area: "Центр",
    address: "ул. Кабанбай батыра 83, Алматы",
    phone: "+7 701 555 20 20",
    averageCheck: 20000,
    rating: 4.6,
    tags: ["Бранч", "Вино", "Открытая кухня"],
    description: "Светлый европейский ресторан для бранча, вина и ужинов после работы.",
    hours: "10:00-23:00",
    images: [{ id: "a1", url: image("photo-1544148103-0773bf10d330", "sat=-20"), alt: "Интерьер Atelier" }],
    hasBooking: false
  }
];

export const initialBookings = [
  {
    id: "BK-2405",
    restaurantId: "nomad",
    restaurantName: "Nomad",
    date: "2026-08-01",
    time: "18:30",
    partySize: 2,
    hall: "main",
    tableId: "t101",
    tableNumber: "101",
    guestName: "Айдана",
    guestPhone: "+7 701 000 12 12",
    status: "Confirmed",
    guestDetails: { occasion: "День рождения" },
    source: "Guest",
    createdAt: "2026-08-01T07:00:00.000Z",
    updatedAt: "2026-08-01T07:00:00.000Z",
    history: [{ status: "Confirmed", at: "2026-08-01T07:00:00.000Z", note: "Seed demo booking" }]
  },
  {
    id: "BK-2406",
    restaurantId: "nomad",
    restaurantName: "Nomad",
    date: "2026-08-01",
    time: "19:00",
    partySize: 4,
    hall: "terrace",
    tableId: "t402",
    tableNumber: "402",
    guestName: "Марлен",
    guestPhone: "+7 701 000 34 34",
    status: "Confirmed",
    guestDetails: { allergies: "Орехи", wishes: "Стол подальше от музыки" },
    source: "WhatsApp",
    createdAt: "2026-08-01T08:00:00.000Z",
    updatedAt: "2026-08-01T08:00:00.000Z",
    history: [{ status: "Confirmed", at: "2026-08-01T08:00:00.000Z", note: "Seed demo booking" }]
  }
] as const;
