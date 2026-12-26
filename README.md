🎯 О проекте
REEL TO REAL — полноценный B2C интернет-магазин для аудиофилов.
Ключевые особенности
📦 Каталог до 1 000 SKU с глубокими фильтрами (бренд, цена, направление, цвет, патефон).
🛒 Корзина + мини-корзина (drawer) + гостевой чекаут.
🔐 Аутентификация: email/password + Telegram OTP (альтернативный вход по телефону).
🌐 Локализация: RU + EN (next-intl v4).
🌗 Тёмная и светлая темы (переключатель в шапке + сохранение в localStorage).
📝 Блог на MDX (5 стартовых статей, текст + картинки).
🏪 Самовывоз из магазинов (флаг pickupAvailable у товара).
💳 Оплата: mock-провайдер (ЮKassa — позже, через env-переключатель).
🚚 Доставка: mock-провайдер (ApiShip / СДЭК / Почта — позже, через env-переключатель).
👤 Личный кабинет: заказы, адреса, избранное.
🛠 Своя админка для управления товарами, заказами, клиентами.
📊 Яндекс.Метрика для аналитики (после cookie-consent).
📱 Адаптив (mobile-first).
География и объём
Параметр Значение
География Россия
Объём каталога До 1 000 SKU
Языки RU + EN
Темы Тёмная + светлая
Команда Соло-разработчик
Дедлайн Нет (спокойный темп, 2–3 месяца)
Бюджет $0/мес (полностью бесплатный стек)
🛠 Технологический стек (актуальные стабильные версии, декабрь 2026)

Слой Технология Версия / примечание
Frontend + Backend Next.js 16 (App Router, Turbopack) Active LTS
UI React 19.3 Стабильная
Язык TypeScript 7.1 Стабильная
Стили Tailwind CSS 4.3 + SCSS (sass) Стабильная
Компоненты shadcn/ui (CLI v4, Radix UI) Стабильная
Темы next-themes 0.4.x Стабильная
БД PostgreSQL (Neon Free) Бесплатный план
ORM Drizzle ORM 0.45.x (НЕ 1.0 RC) Стабильная
Auth Better Auth (вместо NextAuth) Рекомендуемый преемник Auth.js
Поиск Postgres FTS (TSVector) —
Изображения Cloudinary Free SDK v2
Платежи Mock-провайдер (ЮKassa — позже) Env-переключатель
Доставка Mock-провайдер (ApiShip — позже) Env-переключатель
Блог next-mdx-remote + gray-matter Вместо Contentlayer (заброшен)
i18n next-intl 4.16.x Совместим с Next.js 16
Аналитика Яндекс.Метрика После cookie-consent
Email Resend 6.x Free tier
OTP Telegram Bot API (через @myotp/better-auth или кастом) Бесплатно
Тесты Vitest 5.0.x Требует Node.js >= 22.12
Деплой Vercel Hobby —
Пакетный менеджер pnpm —
Важные изменения относительно исходного брифа
Next.js 16 вместо 15 — Active LTS, middleware.ts переименован в proxy.ts .

Better Auth вместо NextAuth v5 — NextAuth v5 остаётся beta и переведён в maintenance-only; Better Auth — рекомендуемый преемник .
Drizzle ORM 0.45.x — 1.0 всё ещё в RC (ноябрь 2026), не GA .
TypeScript 7.1 — target по умолчанию es2026 .
Vitest 5 — требует Node.js >= 22.12.0 .
SCSS добавлен — sass в зависимостях, поддержка .module.scss и глобальных .scss наряду с Tailwind.
Contentlayer заменён на next-mdx-remote + gray-matter — стабильнее с Next.js 16.
Платежи/доставка — mock-провайдеры с env-переключателем (PAYMENT_PROVIDER=mock|yookassa, DELIVERY_PROVIDER=mock|apiship).

✅ Функционал
Каталог
□ Главная страница (hero, категории, коллекции, популярные товары).
□ Каталог с фильтрами (бренд, цена, направление, цвет, патефон) + пагинация.
□ Карточка товара (галерея, характеристики, отзывы, похожие товары).
□ Коллекции (ручные подборки товаров).
□ Поиск (Postgres FTS + подсказки).

Корзина и заказ
□ Корзина (Zustand 5 + localStorage).
□ Мини-корзина (shadcn Sheet).
□ Оформление заказа (гостевой чекаут).
□ Создание заказа (Server Action).
□ Email-уведомление (Resend, mock до получения ключа).

Аутентификация (Better Auth)
□ Регистрация / вход (email + password).
□ Подтверждение email (Resend).
□ Telegram OTP (альтернативный вход по телефону).
□ Личный кабинет (заказы, адреса, избранное).
□ Роль admin (через admin-плагин Better Auth).

Админка
□ Защита (role admin).
□ Товары — CRUD + загрузка фото в Cloudinary.
□ Категории и коллекции — CRUD.
□ Заказы — список, смена статуса, детали.
□ Клиенты — список, детали.
□ Настройки (реквизиты, доставка, оплата).

Блог
□ MDX в content/blog/*.mdx (5 стартовых статей).
□ next-mdx-remote + gray-matter — типизация, slug, reading time.
□ Страницы блога.
□ SEO (мета-теги, Open Graph).
Платежи и доставка
□ Mock-провайдеры (интерфейсы PaymentProvider, DeliveryProvider).
□ Переключение через env.
□ Самовывоз — флаг pickupAvailable у товара + список магазинов.
□ Реальные адаптеры (ЮKassa, ApiShip) — позже, когда появятся ключи.

Темы
□ Тёмная тема (по умолчанию).
□ Светлая тема.
□ Переключатель в шапке (иконка солнца/луны).
□ Сохранение выбора в localStorage.
□ Поддержка prefers-color-scheme (системная тема).
Полировка
□ SEO (sitemap, robots.txt, мета-теги).
□ Производительность (next/image, lazy loading, ISR).
□ Адаптив (mobile-first).
□ Яндекс.Метрика (после cookie-consent).
□ Cookie-баннер.
□ 404.
□ Error boundary.
□ Тесты (Vitest 5).

📂 Структура проекта
reel-to-real/
├── content/
│ └── blog/ # MDX-статьи блога (5 стартовых)
├── public/
│ ├── fonts/ # Шрифты из Figma
│ └── images/ # Статические изображения
├── src/
│ ├── app/ # Next.js App Router
│ │ ├── (shop)/ # Публичные страницы магазина
│ │ │ ├── page.tsx # Главная
│ │ │ ├── catalog/ # Каталог
│ │ │ ├── product/[slug]/ # Карточка товара
│ │ │ ├── collections/ # Коллекции
│ │ │ ├── cart/ # Корзина
│ │ │ ├── checkout/ # Оформление заказа
│ │ │ ├── blog/ # Блог
│ │ │ ├── contacts/ # Контакты
│ │ │ └── shops/ # Магазины
│ │ ├── (auth)/ # Авторизация
│ │ │ ├── login/
│ │ │ └── register/
│ │ ├── (account)/ # Личный кабинет
│ │ │ ├── profile/
│ │ │ ├── orders/
│ │ │ └── addresses/
│ │ ├── (admin)/ # Админка
│ │ │ ├── admin/
│ │ │ │ ├── products/
│ │ │ │ ├── categories/
│ │ │ │ ├── collections/
│ │ │ │ ├── orders/
│ │ │ │ └── customers/
│ │ ├── api/ # API Routes
│ │ │ ├── auth/ # Better Auth handler
│ │ │ ├── cloudinary/ # Загрузка фото
│ │ │ └── ...
│ │ ├── layout.tsx # Root layout (ThemeProvider)
│ │ └── globals.css # CSS-переменные тем + Tailwind
│ ├── components/
│ │ ├── ui/ # shadcn/ui компоненты
│ │ ├── shop/ # Компоненты магазина
│ │ │ ├── ProductCard/
│ │ │ ├── ProductGrid/
│ │ │ ├── Filters/
│ │ │ ├── CartDrawer/
│ │ │ ├── Header/
│ │ │ ├── ThemeToggle/ # Переключатель тем
│ │ │ └── Footer/
│ │ └── admin/ # Компоненты админки
│ ├── db/
│ │ ├── schema.ts # Drizzle-схема
│ │ ├── index.ts # Подключение к БД
│ │ └── migrations/ # Миграции
│ ├── lib/
│ │ ├── auth.ts # Better Auth конфиг
│ │ ├── auth-client.ts # Better Auth клиент
│ │ ├── cloudinary.ts # Cloudinary клиент
│ │ ├── resend.ts # Resend клиент
│ │ ├── payment/ # PaymentProvider (mock + yookassa)
│ │ ├── delivery/ # DeliveryProvider (mock + apiship)
│ │ └── utils.ts # Утилиты
│ ├── hooks/ # Кастомные хуки
│ ├── stores/ # Zustand-сторы (корзина)
│ ├── i18n/ # next-intl (RU/EN)
│ │ ├── messages/
│ │ │ ├── ru.json
│ │ │ └── en.json
│ │ └── request.ts
│ ├── types/ # Типы
│ └── proxy.ts # Proxy (бывший middleware) — i18n + auth
├── drizzle.config.ts
├── next.config.ts
├── tailwind.config.ts # (или @theme в globals.css для v4)
├── tsconfig.json
├── package.json
└── README.md
