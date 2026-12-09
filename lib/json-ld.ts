// "Letter of Recommendation Template" -> "Letter of Recommendation LaTeX Template",
// never "... Template LaTeX Template"; a title that already says "LaTeX" and
// "Template" (e.g. "Cover Letter LaTeX Template (Overleaf-Compatible)") is kept as is.
export const templateJsonLdName = (title: string): string => {
  if (/\blatex\b/i.test(title) && /\btemplate\b/i.test(title)) return title;
  return /\btemplate$/i.test(title)
    ? title.replace(/\s*template$/i, " LaTeX Template")
    : `${title} LaTeX Template`;
};

export interface FaqJsonLdItem {
  question: string;
  answer: string;
}

/** schema.org FAQPage markup for a list of question/answer pairs. */
export const getFaqJsonLd = (items: FaqJsonLdItem[], inLanguage?: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(inLanguage ? { inLanguage } : {}),
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
};

export interface HowToStepJsonLd {
  name: string;
  text: string;
}

/** schema.org HowTo markup for an ordered list of steps rendered on the page. */
export const getHowToJsonLd = (name: string, steps: HowToStepJsonLd[], inLanguage?: string) => {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    ...(inLanguage ? { inLanguage } : {}),
    step: steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: step.name,
      text: step.text,
    })),
  };
};

export interface BreadcrumbJsonLdItem {
  name: string;
  url: string;
}

/** schema.org BreadcrumbList markup for a trail of page links. */
export const getBreadcrumbJsonLd = (items: BreadcrumbJsonLdItem[]) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
};

/**
 * Serialises JSON-LD for a <script type="application/ld+json"> tag, escaping
 * `<` so user-visible text can never close the script element.
 */
export const serializeJsonLd = (data: unknown): string =>
  JSON.stringify(data).replace(/</g, "\\u003c");
