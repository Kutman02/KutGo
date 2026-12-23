import { useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Что показать, если картинки нет или она не загрузилась */
  fallback?: string;
}

/** Картинка с плавным появлением и заглушкой (эмодзи) при ошибке. */
export function SmartImage({ src, alt, fallback = '🍽️', className, ...rest }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn('flex items-center justify-center bg-surface-2 text-5xl', className)}>
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn('bg-surface-2 transition-opacity duration-300', loaded ? 'opacity-100' : 'opacity-0', className)}
      {...rest}
    />
  );
}
