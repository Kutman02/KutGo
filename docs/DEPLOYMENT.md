# Публикация сайта

Сайт полностью статический: после `npm run build` в папке `dist/` лежат готовые файлы. Сервер не нужен.

## Порядок обновления

```bash
npm run dev          # правки в /admin → «Сохранить»
git add -A
git commit -m "Обновление меню"
git push             # Vercel/Netlify пересоберёт сайт автоматически
```

Если хостинг не подключён к Git:

```bash
npm run build        # → dist/
npm run preview      # проверить сборку локально
```
Затем загрузите содержимое `dist/` на хостинг.

## Vercel
- Framework: **Vite**, Build: `npm run build`, Output: `dist`.
- `vercel.json` в корне перенаправляет все пути на `index.html`, поэтому прямые ссылки вроде `/cart` и `/info` работают.

## Netlify
- Build: `npm run build`, Publish: `dist`.
- `public/_redirects` уже содержит правило для SPA.

## Другой хостинг (nginx и т.п.)
Отдавайте `index.html` на любой неизвестный путь:
```nginx
location / { try_files $uri /index.html; }
```

## Что НЕ попадает на сайт
- Код админки и dev-API: вырезаются при сборке.
- Картинки из `public/images/uploads/` **попадают**, это нормально: они нужны сайту.
