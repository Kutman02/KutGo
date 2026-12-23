import { useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { sizedImage } from '@/lib/image';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Что показать, если картинки нет или она не загрузилась */
  fallback?: string;
  /** Ширина, в которой картинка показывается (CSS px) — чтобы не грузить лишнее */
  displayWidth?: number;
}

/** Картинка нужного размера, с плавным появлением и заглушкой при ошибке. */
export function SmartImage({ src, alt, fallback = '🍽️', displayWidth, className, ...rest }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div role="img" aria-label={alt} className={cn('flex items-center justify-center bg-surface-2 text-5xl', className)}>
        {fallback}
      </div>
    );
  }

  return (
    <img
      src={displayWidth ? sizedImage(src, displayWidth) : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      draggable={false}
      // Картинка из кэша может загрузиться раньше, чем React повесит onLoad
      ref={(el) => {
        if (el?.complete && el.naturalWidth > 0 && !loaded) setLoaded(true);
      }}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={cn('bg-surface-2 transition-opacity duration-200', loaded ? 'opacity-100' : 'opacity-0', className)}
      {...rest}
    />
  );
}
