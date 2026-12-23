import { Link } from 'react-router-dom';
import { useRestaurant } from '@/hooks/useRestaurant';
import { SmartImage } from '@/components/ui/SmartImage';

export function Logo() {
  const { info } = useRestaurant();
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2.5">
      <SmartImage
        src={info.logo}
        alt=""
        fallback="🍽️"
        loading="eager"
        className="h-10 w-10 shrink-0 rounded-2xl object-cover text-xl ring-1 ring-line"
      />
      <span className="min-w-0">
        <span className="block truncate font-display text-[17px] font-semibold leading-tight">{info.name}</span>
        <span className="hidden truncate text-xs text-muted sm:block">{info.tagline}</span>
      </span>
    </Link>
  );
}
