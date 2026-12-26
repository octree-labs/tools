import { test } from 'node:test';
import assert from 'node:assert/strict';
import { templates, templateCategories } from '../lib/templates';
import {
  TEMPLATE_CATEGORY_PAGES,
  getTemplateCategoryPage,
  templateCategorySlugs,
  templatesInCategory,
} from '../lib/template-categories';

test('category landing slugs never collide with a template slug', () => {
  const templateSlugs = new Set(templates.map((t) => t.slug));
  for (const slug of templateCategorySlugs) {
    assert.ok(!templateSlugs.has(slug), `${slug} is both a category and a template slug`);
    assert.match(slug, /^[a-z0-9-]+$/);
  }
  assert.equal(new Set(templateCategorySlugs).size, templateCategorySlugs.length, 'duplicate category slug');
});

test('every template category has one landing page with at least one template', () => {
  const categories = templateCategories.map((c) => c.name).filter((name) => name !== 'All Templates');
  assert.deepEqual(
    TEMPLATE_CATEGORY_PAGES.map((p) => p.category).sort(),
    [...categories].sort(),
  );
  for (const page of TEMPLATE_CATEGORY_PAGES) {
    assert.ok(templatesInCategory(page.category).length > 0, `${page.slug} lists no templates`);
    assert.equal(getTemplateCategoryPage(page.slug), page);
  }
  assert.equal(getTemplateCategoryPage('no-such-category'), undefined);
});

test('category landing metadata stays within title and description limits', () => {
  for (const page of TEMPLATE_CATEGORY_PAGES) {
    assert.ok(page.title.length <= 60, `${page.slug} title is ${page.title.length} chars`);
    assert.ok(page.description.length <= 155, `${page.slug} description is ${page.description.length} chars`);
    assert.ok(page.faq.length >= 2, `${page.slug} needs FAQs`);
    // intro() returns JSX; it renders in Next, not under node:test's transform.
    assert.equal(typeof page.intro, 'function', `${page.slug} needs intro paragraphs`);
  }
});
