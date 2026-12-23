# Формат `src/data/restaurant.json`

TypeScript-описание: `src/types/restaurant.ts`.

```jsonc
{
  "info": {
    "name": "KutGo",                       // название
    "tagline": "Горячая еда с доставкой",  // слоган
    "description": "…",                    // текст на странице «О нас»
    "logo": "/images/logo.png",            // /images/... или https://...
    "coverImage": "https://…",             // обложка на главной
    "city": "Бишкек",
    "address": "ул. Киевская, 95",
    "brandColor": "#ffc21a"                // фирменный цвет (HEX)
  },
  "contacts": {
    "whatsapp": "996774522640",            // ★ номер для заказов: только цифры с кодом страны
    "phone": "+996 774 522 640",
    "mapUrl": "https://2gis.kg/…",         // ссылка на заведение на карте
    "instagram": "https://instagram.com/…",
    "website": "",
    "links": [{ "id": "link-1", "label": "Telegram", "url": "https://t.me/…" }]
  },
  "hours": {
    "timezone": "Asia/Bishkek",            // IANA-таймзона
    "schedule": [                          // 7 дней: mon … sun
      { "day": "mon", "closed": false, "open": "10:00", "close": "23:00" },
      { "day": "fri", "closed": false, "open": "10:00", "close": "02:00" } // после полуночи
    ]
  },
  "order": {
    "currency": "сом",
    "deliveryEnabled": true,
    "pickupEnabled": true,
    "deliveryFee": 150,                    // 0 — бесплатно всегда
    "freeDeliveryFrom": 1500,              // 0 — выключено
    "minOrder": 500,                       // 0 — без ограничений
    "acceptWhenClosed": true,              // принимать предзаказы
    "deliveryTime": "40–60 мин"
  },
  "legal": {                               // документы и согласие (раздел «Документы и согласие»)
    "operatorName": "ИП Асанов А. А.",     // продавец; пусто — в документах название заведения
    "taxId": "",                           // ИНН
    "legalAddress": "",
    "privacyContact": "",                  // email/телефон для обращений по данным
    "retentionPeriod": "12 месяцев",       // пусто — общая формулировка
    "paymentTerms": "наличными или переводом курьеру",
    "extraTerms": "",                      // свободный текст, абзацы через пустую строку
    "updatedAt": "2026-12-24",             // дата редакции; при смене клиенты дают согласие заново
    "requireConsent": true                 // галочка согласия перед заказом
  },
  "categories": [
    { "id": "pizza", "name": "Пицца", "emoji": "🍕" }   // порядок = порядок на сайте
  ],
  "products": [
    {
      "id": "pepperoni",
      "categoryId": "pizza",               // id из categories
      "name": "Пепперони",
      "description": "…",
      "price": 520,                        // используется, если variants пустой
      "image": "https://…",
      "weight": "",                        // «350 г», «0,5 л»
      "variants": [
        { "id": "pepperoni-30", "name": "30 см", "price": 690 }
      ],
      "available": true,                   // false — «нет в наличии»
      "popular": true                      // пометка «хит» у названия
    }
  ]
}
```

Если раздела `legal` в файле нет (старый файл или резервная копия), сайт и админка подставят значения по умолчанию.

**Важно:** не меняйте `id` у существующих товаров и вариантов: по ним корзина клиентов связывается с меню. Если id изменится, такой товар просто пропадёт из уже собранных корзин.
