# Архитектура

## Главная идея

У проекта нет сервера и базы данных. Единственный источник данных — файл **`src/data/restaurant.json`**.

```
           режим разработки (npm run dev)                     production
┌──────────────┐  PUT /__admin/restaurant  ┌──────────────────────┐   npm run build   ┌────────────┐
│  /admin (UI) │ ────────────────────────▶ │ src/data/restaurant. │ ────────────────▶ │  dist/ —   │
│  dev-only    │ ◀──────────────────────── │        json          │  (JSON в бандле)  │  статика   │
└──────────────┘  GET /__admin/restaurant  └──────────────────────┘                   └────────────┘
                           ▲
                 vite/adminApiPlugin.ts (apply: 'serve')
```

- **Админка** и **dev-API** существуют только при `npm run dev`:
  - плагин `vite/adminApiPlugin.ts` объявлен с `apply: 'serve'` и при сборке не подключается;
  - маршрут `/admin` регистрируется под условием `import.meta.env.DEV`, поэтому при сборке Vite выбрасывает код админки целиком.
- Сайт импортирует JSON напрямую, и при сборке данные попадают в бандл.

## Структура папок

```
├─ vite/
│  └─ adminApiPlugin.ts      Dev-API: чтение и запись restaurant.json, загрузка картинок
├─ public/images/            Логотип и загруженные через админку фото (uploads/)
├─ docs/                     Документация
└─ src/
   ├─ main.tsx               Точка входа
   ├─ app/                   Сборка приложения: провайдеры и маршруты
   │  ├─ App.tsx
   │  └─ router.tsx
   ├─ data/
   │  └─ restaurant.json     ★ Все данные заведения
   ├─ types/
   │  └─ restaurant.ts       Типы данных (схема restaurant.json)
   ├─ lib/                   Чистые утилиты без React и без бизнес-логики
   │  ├─ cn.ts               склейка классов
   │  ├─ format.ts           форматирование цен, плюрализация
   │  ├─ id.ts               генерация id, транслитерация
   │  └─ storage.ts          безопасный localStorage
   ├─ services/              Бизнес-логика (чистые функции, легко тестировать)
   │  ├─ restaurant.ts       доступ к данным, цены, группировка меню
   │  ├─ schedule.ts         открыто или закрыто, часовые пояса
   │  ├─ pricing.ts          итоги корзины, доставка, минимальный заказ
   │  └─ whatsapp.ts         текст заказа и ссылка wa.me
   ├─ store/                 Redux: только корзина
   │  ├─ cartSlice.ts
   │  ├─ hooks.ts
   │  └─ index.ts            + сохранение корзины в localStorage
   ├─ hooks/                 React-хуки — мост между services/store и UI
   │  ├─ useRestaurant.ts    useCart.ts  useTheme.ts  useOpenStatus.ts
   │  └─ useBrandTheme.ts    useCustomerDetails.ts  useScrollSpy.ts
   ├─ components/
   │  ├─ ui/                 Базовый UI-кит: Button, Field, Dialog, QuantityStepper…
   │  ├─ icons/              Иконки, которых нет в lucide
   │  ├─ layout/             Шапка, подвал, мобильная панель корзины
   │  ├─ menu/               Обложка, категории, карточка товара, окно товара
   │  └─ cart/               Строка корзины, итоги, форма заказа
   ├─ pages/                 Страницы — только компоновка компонентов
   │  ├─ MenuPage.tsx  CartPage.tsx  InfoPage.tsx  NotFoundPage.tsx
   ├─ admin/                 ★ Dev-админка (в production не попадает)
   │  ├─ AdminPage.tsx       Каркас: верхняя панель, навигация, сохранение
   │  ├─ useAdminDraft.ts    Черновик, отслеживание изменений, сохранение
   │  ├─ api.ts              Клиент к dev-API
   │  ├─ validation.ts       Проверка данных перед сохранением
   │  ├─ utils.ts
   │  ├─ components/         Поля админки: Toggle, ImageField, Select…
   │  └─ sections/           Разделы: товары, категории, заведение, контакты…
   │     └─ index.ts         Реестр разделов
   └─ styles/index.css       Дизайн-токены и тема Tailwind
```

## Правила зависимостей

```
pages → components → hooks → services / store → lib, types
admin → (может использовать всё выше)       сайт → НЕ импортирует admin
```

- `lib/` и `services/` не знают о React.
- Компоненты не читают JSON напрямую, только через `useRestaurant()`.
- Корзина хранит лишь `productId + variantId + quantity`. Название и цена всегда берутся из актуальных данных, поэтому новая цена из админки сразу видна и в собранной корзине. Если товар удалили или сняли с продажи, он пропадает из корзины.

## Дизайн-система

Токены описаны в `src/styles/index.css` как CSS-переменные и подключены в Tailwind через `@theme inline`:

| Класс | Назначение |
| --- | --- |
| `bg-canvas` | фон страницы |
| `bg-surface`, `bg-surface-2` | карточки и вторичные поверхности |
| `text-ink`, `text-muted` | основной и второстепенный текст |
| `border-line` | границы |
| `bg-brand`, `text-brand` | фирменный цвет (меняется в админке) |

Тёмная тема включается классом `.dark` на `<html>`: переопределяются только переменные, компоненты не меняются.
Шрифты: **Unbounded** для заголовков, **Manrope** для текста.

## Как расширять

- **Новое поле у заведения или товара**: добавьте его в `types/restaurant.ts` и в `restaurant.json`, затем в нужный раздел `admin/sections/*` и в компонент сайта.
- **Новый раздел админки**: создайте компонент в `admin/sections/` и допишите его в `admin/sections/index.ts`.
- **Новая страница**: создайте `pages/XxxPage.tsx` и добавьте маршрут в `app/router.tsx`.
