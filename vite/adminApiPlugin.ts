/**
 * Dev-only API для админ-панели.
 *
 * Работает ТОЛЬКО при `npm run dev` (apply: 'serve') и в production-сборку не попадает.
 * Админка в браузере отправляет сюда изменённые данные, а плагин записывает их
 * в `src/data/restaurant.json` — единственный источник данных сайта.
 * После записи Vite сам перезагружает данные (HMR), а при `npm run build`
 * актуальный JSON попадает в бандл.
 *
 *   GET  /__admin/restaurant   → текущий JSON
 *   PUT  /__admin/restaurant   → сохранить JSON (тело — объект RestaurantConfig)
 *   POST /__admin/upload       → загрузить картинку в public/images/uploads
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

const DATA_FILE = path.resolve(process.cwd(), 'src/data/restaurant.json');
const UPLOAD_DIR = path.resolve(process.cwd(), 'public/images/uploads');
const PUBLIC_UPLOAD_PATH = '/images/uploads';
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
const ALLOWED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif', '.svg']);

function readBody(req: IncomingMessage, limit: number): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on('data', (chunk: Buffer) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('Файл слишком большой'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function send(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'image'
  );
}

/** Минимальная проверка структуры, чтобы случайно не затереть файл мусором. */
function looksLikeConfig(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.info === 'object' &&
    typeof v.contacts === 'object' &&
    typeof v.hours === 'object' &&
    typeof v.order === 'object' &&
    Array.isArray(v.categories) &&
    Array.isArray(v.products)
  );
}

export function adminApiPlugin(): Plugin {
  return {
    name: 'kutgo-admin-api',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__admin/restaurant', async (req, res) => {
        try {
          if (req.method === 'GET') {
            const raw = await fs.readFile(DATA_FILE, 'utf-8');
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(raw);
            return;
          }
          if (req.method === 'PUT') {
            const body = await readBody(req, 5 * 1024 * 1024);
            const data = JSON.parse(body.toString('utf-8'));
            if (!looksLikeConfig(data)) {
              send(res, 400, { error: 'Неверная структура данных' });
              return;
            }
            await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf-8');
            send(res, 200, { ok: true, savedAt: new Date().toISOString() });
            return;
          }
          send(res, 405, { error: 'Method not allowed' });
        } catch (err) {
          send(res, 500, { error: (err as Error).message });
        }
      });

      server.middlewares.use('/__admin/upload', async (req, res) => {
        if (req.method !== 'POST') {
          send(res, 405, { error: 'Method not allowed' });
          return;
        }
        try {
          const original = decodeURIComponent(String(req.headers['x-file-name'] ?? 'image.jpg'));
          const ext = path.extname(original).toLowerCase();
          if (!ALLOWED_EXT.has(ext)) {
            send(res, 400, { error: `Недопустимый формат: ${ext || 'без расширения'}` });
            return;
          }
          const body = await readBody(req, MAX_UPLOAD_BYTES);
          const fileName = `${slugify(path.basename(original, ext))}-${Date.now().toString(36)}${ext}`;
          await fs.mkdir(UPLOAD_DIR, { recursive: true });
          await fs.writeFile(path.join(UPLOAD_DIR, fileName), body);
          send(res, 200, { url: `${PUBLIC_UPLOAD_PATH}/${fileName}` });
        } catch (err) {
          send(res, 500, { error: (err as Error).message });
        }
      });
    },
  };
}
