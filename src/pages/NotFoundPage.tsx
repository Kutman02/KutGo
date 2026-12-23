import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <EmptyState
      emoji="🍽️"
      title="Страница не найдена"
      text="Возможно, она была удалена или вы перешли по неверной ссылке"
      action={
        <Link to="/">
          <Button size="lg" tabIndex={-1}>
            Вернуться в меню
          </Button>
        </Link>
      }
    />
  );
}
