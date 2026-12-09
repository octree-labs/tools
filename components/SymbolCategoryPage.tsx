import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { SymbolCategoryPageClient } from "@/components/SymbolCategoryPageClient";
import { serializeJsonLd } from "@/lib/json-ld";
import { localizedPath } from "@/lib/seo";
import { symbolSlugToTranslationKey } from "@/lib/symbol-categories";
import type { SymbolItem } from "@/lib/symbols";
import { buildCategoryStarterDocument } from "@/lib/symbol-pages/starter";

const SITE = "https://tools.useoctree.com";

const slugByKey = Object.fromEntries(
    Object.entries(symbolSlugToTranslationKey).map(([slug, key]) => [key, slug]),
);

/**
 * Server wrapper: builds the category's Open-in-Octree starter document and
 * BreadcrumbList JSON-LD here so the symbol facts and copy stay out of the
 * client bundle.
 */
export default async function SymbolCategoryPage({
    symbols,
    categoryKey,
    intro,
}: {
    symbols: SymbolItem[];
    categoryKey: string;
    intro?: ReactNode;
}) {
    const categorySlug = slugByKey[categoryKey];
    const starter = categorySlug ? buildCategoryStarterDocument(categorySlug) : undefined;
    const locale = await getLocale();
    const t = await getTranslations({ locale, namespace: "symbols" });
    const categoryTitle = t.has(`categories.${categoryKey}.title`)
        ? t(`categories.${categoryKey}.title`)
        : categorySlug ?? categoryKey;

    const breadcrumbJsonLd = categorySlug
        ? {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                  { name: t("title"), path: "/symbols" },
                  { name: categoryTitle, path: `/symbols/${categorySlug}` },
              ].map((item, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: item.name,
                  item: `${SITE}${localizedPath(item.path, locale)}`,
              })),
          }
        : null;

    return (
        <>
            {breadcrumbJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
                />
            )}
            <SymbolCategoryPageClient
                symbols={symbols}
                categoryKey={categoryKey}
                categorySlug={categorySlug}
                starterLatex={starter?.latex}
                intro={intro}
            />
        </>
    );
}
