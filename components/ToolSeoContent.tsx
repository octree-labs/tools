import { isValidElement, type ReactNode } from "react";
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getHowToJsonLd,
  serializeJsonLd,
  type FaqJsonLdItem,
} from "@/lib/json-ld";
import { localizedPath } from "@/lib/seo";

const SITE = "https://tools.useoctree.com";

/** Extracts plain text from a ReactNode so JSON-LD never receives JSX objects. */
function reactNodeToText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(reactNodeToText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return reactNodeToText(node.props.children);
  }
  return "";
}

/**
 * Editorial block rendered below a tool. It is a server component (no hooks)
 * so it is part of the static HTML in every locale. Each tool keeps its
 * English copy in its own seo-content.tsx and passes it here; translations
 * live in lib/tool-seo/locales and are picked by LocalizedToolSeoContent.
 */

export interface ToolSeoItem {
  title: string;
  body: ReactNode;
}

export interface ToolSeoContentProps {
  /** The H2; it carries the page's main search phrase. */
  heading: string;
  /** What the tool does, which engine runs it, and its limits. */
  intro: ReactNode;
  stepsHeading: string;
  steps: ToolSeoItem[];
  tipsHeading?: string;
  tips?: ToolSeoItem[];
  /** Optional extra section (e.g. copyable examples or quick-reference table). */
  extraSection?: ReactNode;
  faqHeading: string;
  /** Rendered as a list and as FAQPage JSON-LD; keep answers plain text. */
  faq: FaqJsonLdItem[];
  /** Closing line with the internal links (learn page, related tools). */
  related: ReactNode;
  /** BCP 47 tag of a translated block, emitted as the FAQPage/HowTo inLanguage. */
  inLanguage?: string;
  /** Tool URL slug (e.g. "pdf-to-latex"), used to emit BreadcrumbList JSON-LD. */
  toolSlug?: string;
  /** Route locale for BreadcrumbList URLs (defaults to "en"). */
  locale?: string;
}

export function ToolSeoContent({
  heading,
  intro,
  stepsHeading,
  steps,
  tipsHeading,
  tips,
  extraSection,
  faqHeading,
  faq,
  related,
  inLanguage,
  toolSlug,
  locale = "en",
}: ToolSeoContentProps) {
  // Chinese prose closes a run-in title with a full-width colon, not "."
  const titleEnd = inLanguage === "zh" ? "：" : ".";
  const howToSteps = steps
    .map((step) => ({
      name: step.title,
      text: reactNodeToText(step.body).replace(/\s+/g, " ").trim(),
    }))
    .filter((step) => step.name && step.text);
  const breadcrumbJsonLd = toolSlug
    ? getBreadcrumbJsonLd([
        { name: "Octree LaTeX Tools", url: `${SITE}${localizedPath("", locale)}` },
        { name: heading, url: `${SITE}${localizedPath(`/tools/${toolSlug}`, locale)}` },
      ])
    : null;

  return (
    <section className="bg-gray-50">
      <div className="mv-content mx-auto max-w-4xl px-6 pb-20 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">{heading}</h2>
        <div className="space-y-4 mb-10">{intro}</div>

        <h3 className="text-xl font-semibold text-gray-900 mb-3">{stepsHeading}</h3>
        <ol className="list-decimal pl-6 space-y-3 mb-10">
          {steps.map((step) => (
            <li key={step.title}>
              <span className="font-medium text-gray-900">{step.title}{titleEnd}</span> {step.body}
            </li>
          ))}
        </ol>

        {extraSection && <div className="mb-10">{extraSection}</div>}

        {tipsHeading && tips && tips.length > 0 && (
          <>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">{tipsHeading}</h3>
            <ul className="list-disc pl-6 space-y-3 mb-10">
              {tips.map((tip) => (
                <li key={tip.title}>
                  <span className="font-medium text-gray-900">{tip.title}{titleEnd}</span> {tip.body}
                </li>
              ))}
            </ul>
          </>
        )}

        <h3 className="text-xl font-semibold text-gray-900 mb-4">{faqHeading}</h3>
        <dl className="space-y-6 mb-10">
          {faq.map((item) => (
            <div key={item.question}>
              <dt className="font-semibold text-gray-900 mb-1">{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-gray-600">{related}</p>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(getFaqJsonLd(faq, inLanguage)) }}
        />
        {howToSteps.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(getHowToJsonLd(stepsHeading, howToSteps, inLanguage)),
            }}
          />
        )}
        {breadcrumbJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
          />
        )}
      </div>
    </section>
  );
}
