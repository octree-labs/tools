import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { OctreeCTA } from "@/components/OctreeCTA";
import { getBreadcrumbJsonLd, serializeJsonLd } from "@/lib/json-ld";
import { localizedPath } from "@/lib/seo";
import {
  TEMPLATE_CATEGORY_PAGES,
  templateCategoryPath,
  templatesInCategory,
  type TemplateCategoryPage,
} from "@/lib/template-categories";
import { GuideFaq, GuideH2, GuideP } from "@/lib/template-guides/ui";

const SITE = "https://tools.useoctree.com";

/**
 * Server-rendered landing page for one template category
 * (/templates/resume-cv, /templates/academic, ...). The English copy from
 * lib/template-categories renders in every locale; template names use the
 * locale's templatesList strings where they exist.
 */
export async function TemplateCategoryLanding({
  page,
  locale,
}: {
  page: TemplateCategoryPage;
  locale: string;
}) {
  const t = await getTranslations({ locale, namespace: "templatesList" });
  const tTemplates = await getTranslations({ locale, namespace: "templates" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const list = templatesInCategory(page.category);
  const href = (path: string) => localizedPath(path, locale);
  const pagePath = templateCategoryPath(page);
  const name = (slug: string, fallback: string) => (t.has(`${slug}.title`) ? t(`${slug}.title`) : fallback);
  const description = (slug: string, fallback: string) =>
    t.has(`${slug}.description`) ? t(`${slug}.description`) : fallback;

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Octree LaTeX Tools", url: `${SITE}${href("")}` },
    { name: "LaTeX Templates", url: `${SITE}${href("/templates")}` },
    { name: page.h1, url: `${SITE}${href(pagePath)}` },
  ]);
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: page.h1,
    description: page.description,
    url: `${SITE}${href(pagePath)}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: list.length,
      itemListElement: list.map((template, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE}${href(`/templates/${template.slug}`)}`,
        name: template.title,
      })),
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          href={href("/templates")}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-8 transition-colors text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          {tTemplates("backToAllTemplates")}
        </Link>

        <article className="mv-content max-w-3xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">{page.h1}</h1>
          {page.intro().map((paragraph, i) => (
            <GuideP key={i}>{paragraph}</GuideP>
          ))}
        </article>

        <section className="mt-10">
          <div className="flex items-center justify-between mb-6 max-w-3xl">
            <h2 className="text-lg font-semibold text-gray-900">{page.category}</h2>
            <span className="text-sm text-gray-500">
              {tCommon("templatesCount", { count: list.length, plural: list.length !== 1 ? "s" : "" })}
            </span>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {list.map((template) => (
              <li
                key={template.slug}
                className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 flex flex-col p-4"
              >
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  <Link href={href(`/templates/${template.slug}`)} className="hover:text-blue-600">
                    {name(template.slug, template.title)}
                  </Link>
                </h3>
                <p className="text-xs text-gray-500 mb-3 flex-1">
                  {description(template.slug, template.description)}
                </p>
                <div className="flex gap-2 mt-auto">
                  <Link
                    href={href(`/templates/${template.slug}`)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white text-gray-700 text-sm font-medium rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                  >
                    {tCommon("view")}
                  </Link>
                  <a
                    href={template.previewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                  >
                    PDF
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <article className="mv-content max-w-3xl">
          <GuideH2 id="faq">{page.h1}: FAQ</GuideH2>
          <GuideFaq items={page.faq} />

          <GuideH2 id="categories">More LaTeX template categories</GuideH2>
          <ul className="flex flex-wrap gap-2 mb-4">
            {TEMPLATE_CATEGORY_PAGES.filter((other) => other.slug !== page.slug).map((other) => (
              <li key={other.slug}>
                <Link
                  href={href(templateCategoryPath(other))}
                  className="inline-block px-3 py-1.5 text-sm rounded-full border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                >
                  {other.h1}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={href("/templates")}
                className="inline-block px-3 py-1.5 text-sm rounded-full border border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
              >
                {tTemplates("allTemplates")}
              </Link>
            </li>
          </ul>
        </article>
      </div>

      <div className="mt-8 pb-16">
        <OctreeCTA source={`tools:templates:category:${page.slug}`} />
      </div>
    </div>
  );
}
