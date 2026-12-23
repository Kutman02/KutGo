import type { ReactNode } from 'react';
import type { LegalDocument } from '@/content/legal/types';
import { formatLegalDate } from '@/services/legal';
import { ScreenHeader } from '@/components/layout/ScreenHeader';

interface LegalDocumentViewProps {
  document: LegalDocument;
  /** Блок под текстом: ссылки на другие документы, действия */
  footer?: ReactNode;
}

/** Страница юридического документа: заголовок, дата редакции, разделы. */
export function LegalDocumentView({ document, footer }: LegalDocumentViewProps) {
  return (
    <div className="mx-auto max-w-[760px] px-4 sm:px-6 lg:px-10">
      <ScreenHeader back title={document.title} subtitle={`Редакция от ${formatLegalDate(document.updatedAt)}`} />
      <article className="rounded-[24px] bg-surface px-5 py-6 sm:px-8 sm:py-8">
        {document.sections.map((section) => (
          <section key={section.heading} className="mb-7 last:mb-0">
            <h2 className="mb-2.5 text-lg font-extrabold">{section.heading}</h2>
            <div className="flex flex-col gap-2.5 text-[15px] leading-relaxed text-ink/85">
              {section.blocks.map((block, i) =>
                Array.isArray(block) ? (
                  <ul key={i} className="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted">
                    {block.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={i}>{block}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </article>
      {footer && <div className="mt-6">{footer}</div>}
    </div>
  );
}
