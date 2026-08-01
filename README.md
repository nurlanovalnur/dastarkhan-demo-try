# Dastarkhan Demo

Закрытая демонстрационная web-версия Dastarkhan: гости выбирают конкретный стол на 2D-карте ресторана, а Staff Web сразу видит созданную бронь.

## Запуск

```bash
pnpm install
pnpm dev
```

Проверки:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Demo routes

- `/` - главная
- `/restaurants` - каталог
- `/restaurants/nomad` - основной ресторан
- `/restaurants/nomad/book` - booking flow
- `/bookings` - My Bookings
- `/favorites` - избранное
- `/profile` - профиль
- `/for-restaurants` - публичная B2B-страница
- `/staff/login` - Staff login
- `/staff`, `/staff/bookings`, `/staff/map` - Staff Web

## Demo credentials

- Guest OTP: `1111`
- Staff username: `host`
- Staff password: `demo123`

## Demo data

- Seeded restaurants: `src/lib/demo-data.ts`
- Booking logic: `src/lib/booking-logic.ts`
- Shared local store: `src/lib/store.ts`
- Types and enums: `src/lib/types.ts`

Кнопка `Сбросить demo data` находится в Staff Web sidebar. В profile также можно выйти из demo account и очистить состояние.

## Mock decisions

- Нет реальных SMS, OTP, платежей, депозитов, loyalty, backend, websocket real-time или базы данных.
- Брони, избранное, Staff session, walk-in и блокировка столов сохраняются в `localStorage`.
- Restaurant images используют стабильные remote placeholder URLs.
- Super Admin намеренно не реализован; модели оставлены расширяемыми.

## GitHub Pages

Проект подготовлен для GitHub Pages через static export.

Локальная проверка production-экспорта:

```bash
NEXT_PUBLIC_BASE_PATH=/REPOSITORY_NAME pnpm build
```

После сборки готовые статические файлы находятся в `.next-build/`.

Если репозиторий называется `dastarkhan-demo`, публичный адрес будет примерно:

```text
https://YOUR_USERNAME.github.io/dastarkhan-demo/
```

Если репозиторий называется `YOUR_USERNAME.github.io`, base path не нужен, а адрес будет:

```text
https://YOUR_USERNAME.github.io/
```

GitHub Actions workflow находится в `.github/workflows/deploy-pages.yml`. Он собирает `.next-build/` и публикует сайт в GitHub Pages после push в `main`.
