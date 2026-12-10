# Новости 212

Современный сайт пресс-центра школы №212.

## Что внутри
- Astro
- Cloudflare Pages
- Telegram-форма без регистрации
- Многостраничная структура
- Адаптация под мобильные и ПК
- Темная премиальная стилистика под бренд

## Локальный запуск
```bash
npm install
npm run dev
```

## Сборка
```bash
npm run build
```

## Переменные окружения для Cloudflare Pages
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

## Деплой
1. Подключить репозиторий к Cloudflare Pages.
2. Указать команду сборки: `npm run build`.
3. Указать output directory: `dist`.
4. Добавить секреты в Variables and Secrets.
5. Записать домен `pressa21.2bd.net` как custom domain.
