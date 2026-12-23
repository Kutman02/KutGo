import type { ComponentType } from 'react';
import { Clock, Database, Link2, ListTree, ShieldCheck, ShoppingBasket, Store, Truck, type LucideIcon } from 'lucide-react';
import type { AdminDraft } from '../useAdminDraft';
import { GeneralSection } from './GeneralSection';
import { ContactsSection } from './ContactsSection';
import { HoursSection } from './HoursSection';
import { OrderSection } from './OrderSection';
import { CategoriesSection } from './CategoriesSection';
import { ProductsSection } from './ProductsSection';
import { LegalSection } from './LegalSection';
import { BackupSection } from './BackupSection';

export interface AdminSectionDef {
  id: string;
  label: string;
  icon: LucideIcon;
  component: ComponentType<AdminDraft>;
}

/** Реестр разделов админки. Чтобы добавить раздел — создайте компонент и допишите сюда. */
export const ADMIN_SECTIONS: AdminSectionDef[] = [
  { id: 'products', label: 'Товары', icon: ShoppingBasket, component: ProductsSection },
  { id: 'categories', label: 'Категории', icon: ListTree, component: CategoriesSection },
  { id: 'general', label: 'Заведение', icon: Store, component: GeneralSection },
  { id: 'contacts', label: 'WhatsApp и ссылки', icon: Link2, component: ContactsSection },
  { id: 'hours', label: 'Часы работы', icon: Clock, component: HoursSection },
  { id: 'order', label: 'Доставка и заказ', icon: Truck, component: OrderSection },
  { id: 'legal', label: 'Документы и согласие', icon: ShieldCheck, component: LegalSection },
  { id: 'backup', label: 'Резервная копия', icon: Database, component: BackupSection },
];
