/** Абзац — строка, маркированный список — массив строк. */
export type LegalBlock = string | string[];

export interface LegalSection {
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocument {
  title: string;
  /** Дата редакции, YYYY-MM-DD */
  updatedAt: string;
  sections: LegalSection[];
}
