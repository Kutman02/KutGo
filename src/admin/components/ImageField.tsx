import { useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { Input } from '@/components/ui/Field';
import { SmartImage } from '@/components/ui/SmartImage';
import { cn } from '@/lib/cn';
import { uploadImage } from '../api';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  aspect?: 'square' | 'wide';
  hint?: string;
}

/** Картинка: можно загрузить файл (сохранится в public/images/uploads) или вставить ссылку. */
export function ImageField({ label, value, onChange, aspect = 'wide', hint }: ImageFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      onChange(await uploadImage(file));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-semibold">{label}</span>
      <div className="flex items-start gap-3">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            void handleFile(e.dataTransfer.files[0]);
          }}
          className={cn(
            'group relative shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-line transition hover:border-brand',
            aspect === 'square' ? 'h-24 w-24' : 'h-24 w-36',
          )}
          title="Загрузить файл">
          {value ? (
            <SmartImage src={value} alt="" className="h-full w-full object-cover" fallback="🖼️" />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-muted">
              <ImagePlus size={24} />
            </span>
          )}
          <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100">
            {uploading ? <Loader2 className="animate-spin" size={20} /> : 'Загрузить'}
          </span>
        </button>
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex gap-2">
            <div className="flex-1">
              <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="https://… или /images/…"
                aria-label={`${label}: ссылка`}
              />
            </div>
            {value && (
              <button
                type="button"
                aria-label="Убрать картинку"
                onClick={() => onChange('')}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-2 text-muted hover:text-ink">
                <X size={18} />
              </button>
            )}
          </div>
          <p className={cn('text-xs', error ? 'text-red-500' : 'text-muted')}>
            {error || hint || 'Перетащите файл на превью, нажмите на него или вставьте ссылку'}
          </p>
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => void handleFile(e.target.files?.[0])}
      />
    </div>
  );
}
