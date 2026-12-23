import { Link } from 'react-router-dom';
import { buttonClasses } from '@/components/ui/buttonStyles';
import { EmptyState } from '@/components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState
      emoji="🍽️"
      title="Страница не найдена"
      text="Возможно, она была удалена или вы перешли по неверной ссылке"
      action={
        <Link to="/" className={buttonClasses({ size: 'lg' })}>
          Вернуться в меню
        </Link>
      }
    />
  );
}
