import { TemplateCategoryLanding } from "@/components/templates/TemplateCategoryLanding";
import { getTemplateCategoryPage } from "@/lib/template-categories";
import TemplateDetailPage from "./template-page.client";

/**
 * /templates/<slug> serves two kinds of page: a category landing page when
 * the slug is one of lib/template-categories (server-rendered, indexable), or
 * the template detail page. The layout resolves metadata the same way.
 */
export default async function TemplateSlugPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const category = getTemplateCategoryPage(slug);
  if (category) return <TemplateCategoryLanding page={category} locale={locale} />;
  return <TemplateDetailPage slug={slug} />;
}
