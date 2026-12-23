/**
 * Текст условий заказа. Цены доставки, минимальная сумма и реквизиты
 * подставляются из данных заведения.
 */
import type { RestaurantConfig } from '@/types/restaurant';
import { formatPrice } from '@/lib/format';
import { getOperatorName, getPrivacyContact } from '@/services/legal';
import type { LegalBlock, LegalDocument, LegalSection } from './types';

export function buildTerms(config: RestaurantConfig): LegalDocument {
  const { legal, info, order, contacts } = config;
  const money = (n: number) => formatPrice(n, order.currency);
  const operator = getOperatorName(config);
  const contact = getPrivacyContact(config);

  const seller: LegalBlock[] = [`Продавец — ${operator}${legal.operatorName.trim() ? `, заведение «${info.name}»` : ''}.`];
  const requisites = [
    legal.taxId.trim() && `ИНН: ${legal.taxId.trim()}`,
    legal.legalAddress.trim() && `Юридический адрес: ${legal.legalAddress.trim()}`,
    info.address.trim() && `Адрес заведения: ${[info.city, info.address].filter((s) => s.trim()).join(', ')}`,
    contacts.whatsapp && `WhatsApp для заказов: +${contacts.whatsapp}`,
    contacts.phone.trim() && `Телефон: ${contacts.phone.trim()}`,
  ].filter(Boolean) as string[];
  if (requisites.length) seller.push(requisites);
  seller.push('Часы работы указаны на странице «О заведении».');

  const delivery: string[] = [];
  if (order.deliveryEnabled) {
    delivery.push(
      order.deliveryFee > 0
        ? `Стоимость доставки — ${money(order.deliveryFee)}${order.freeDeliveryFrom > 0 ? `, при заказе от ${money(order.freeDeliveryFrom)} доставка бесплатная` : ''}.`
        : 'Доставка бесплатная.',
    );
    if (order.deliveryTime.trim()) {
      delivery.push(`Примерное время доставки — ${order.deliveryTime.trim()}. Оно может увеличиться в часы большой загрузки или из-за погоды; точное время мы сообщим при подтверждении.`);
    }
    delivery.push('Если адрес находится вне зоны доставки, мы сообщим об этом при подтверждении и предложим самовывоз.');
  }
  if (order.pickupEnabled) {
    delivery.push(info.address.trim() ? `Самовывоз — по адресу: ${info.address.trim()}.` : 'Доступен самовывоз из заведения.');
  }
  if (order.minOrder > 0) {
    delivery.push(`Минимальная сумма заказа — ${money(order.minOrder)} без учёта доставки.`);
  }

  const sections: LegalSection[] = [
    { heading: 'Продавец', blocks: seller },
    {
      heading: 'Меню и цены',
      blocks: [
        `Цены указаны в валюте «${order.currency}». Итоговая сумма заказа видна в корзине и в сообщении перед отправкой.`,
        'Фотографии блюд служат для иллюстрации: подача и внешний вид могут немного отличаться.',
        'Состав и вес указаны в описании блюда. Если у вас аллергия или особые требования к питанию, напишите об этом в комментарии и уточните состав у нас до подтверждения заказа.',
      ],
    },
    {
      heading: 'Как оформляется заказ',
      blocks: [
        [
          'Вы выбираете блюда, указываете имя и адрес и нажимаете «Заказать».',
          'Открывается WhatsApp с текстом заказа. Заказ отправлен, когда вы нажали «Отправить».',
          'Мы отвечаем в WhatsApp. Заказ принят, когда мы подтвердили его и назвали время.',
        ],
        'Сообщение с сайта — это ваша заявка. Мы можем уточнить детали или отказаться от заказа, например если блюда закончились или адрес вне зоны доставки. Тогда мы сообщим об этом в WhatsApp.',
        'Цены в заказе сверяются с меню на сайте. Если текст сообщения изменён перед отправкой, действуют цены меню.',
      ],
    },
  ];

  if (order.acceptWhenClosed) {
    sections.push({
      heading: 'Предзаказ',
      blocks: ['Заказ, отправленный в нерабочее время, считается предзаказом. Мы подтвердим его после открытия.'],
    });
  }

  if (delivery.length) sections.push({ heading: 'Доставка и самовывоз', blocks: delivery });

  sections.push(
    {
      heading: 'Оплата',
      blocks: [
        legal.paymentTerms.trim()
          ? `Оплата — ${legal.paymentTerms.trim()}.`
          : 'Способ оплаты мы согласуем с вами при подтверждении заказа.',
        'На сайте оплата не принимается, и мы никогда не просим данные банковской карты в переписке.',
      ],
    },
    {
      heading: 'Отмена и изменение заказа',
      blocks: [
        'Изменить или отменить заказ можно, написав нам в WhatsApp до того, как мы начали готовить. После начала приготовления отмена возможна по договорённости.',
      ],
    },
    {
      heading: 'Качество и претензии',
      blocks: [
        'Пожалуйста, проверьте заказ при получении. Если блюдо не то, чего-то не хватает или есть претензия к качеству, сообщите нам сразу' +
          (contact ? `: ${contact}` : '') +
          '. Мы заменим блюдо, привезём недостающее или вернём деньги в соответствии с Законом Кыргызской Республики «О защите прав потребителей».',
      ],
    },
    {
      heading: 'Персональные данные',
      blocks: ['Как мы обращаемся с вашими данными, описано в Политике конфиденциальности.'],
    },
  );

  const extra = legal.extraTerms
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  if (extra.length) sections.push({ heading: 'Дополнительные условия', blocks: extra });

  return { title: 'Условия заказа', updatedAt: legal.updatedAt, sections };
}
