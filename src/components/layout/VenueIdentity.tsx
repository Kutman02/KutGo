import { Link } from 'react-router-dom';
import { useRestaurant } from '@/hooks/useRestaurant';
import { SmartImage } from '@/components/ui/SmartImage';
import { OpenStatusBadge } from './OpenStatusBadge';

/** Логотип + название + статус «открыто/закрыто». */
export function VenueIdentity() {
  const { info } = useRestaurant();
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      <SmartImage
        src={info.logo}
        alt=""
        loading="eager"
        fallback="🍽️"
        className="h-12 w-12 shrink-0 rounded-[14px] object-cover text-2xl"
      />
      <span className="min-w-0">
        <span className="block truncate text-lg font-extrabold leading-tight">{info.name}</span>
        <OpenStatusBadge compact />
      </span>
    </Link>
  );
}
