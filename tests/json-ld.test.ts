import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getBreadcrumbJsonLd, getHowToJsonLd, templateJsonLdName } from '../lib/json-ld';

test('appends "LaTeX Template" to a bare template name', () => {
  assert.equal(templateJsonLdName('Cover Letter'), 'Cover Letter LaTeX Template');
  assert.equal(templateJsonLdName('Anschreiben'), 'Anschreiben LaTeX Template');
});

test('does not double "Template" on titles ending in Template', () => {
  assert.equal(
    templateJsonLdName('Letter of Recommendation Template'),
    'Letter of Recommendation LaTeX Template',
  );
});

test('keeps titles that already say LaTeX and Template', () => {
  for (const title of [
    'Cover Letter LaTeX Template (Overleaf-Compatible)',
    'LaTeX Resume Template (Overleaf-Compatible)',
    "Jake's Resume Template (LaTeX, Overleaf-Compatible)",
  ]) {
    assert.equal(templateJsonLdName(title), title);
  }
});

test('getHowToJsonLd builds sequential HowToStep entries', () => {
  const data = getHowToJsonLd('How to convert PDF to LaTeX', [
    { name: 'Upload PDF', text: 'Drop a PDF file.' },
    { name: 'Copy code', text: 'Copy the generated LaTeX.' },
  ]);
  assert.equal(data['@type'], 'HowTo');
  assert.equal(data.step.length, 2);
  assert.equal(data.step[0].position, 1);
  assert.equal(data.step[1].position, 2);
});

test('getBreadcrumbJsonLd builds BreadcrumbList entries with 1-based positions', () => {
  const data = getBreadcrumbJsonLd([
    { name: 'Home', url: 'https://tools.useoctree.com/' },
    { name: 'PDF to LaTeX', url: 'https://tools.useoctree.com/tools/pdf-to-latex' },
  ]);
  assert.equal(data['@type'], 'BreadcrumbList');
  assert.equal(data.itemListElement[0].position, 1);
  assert.equal(data.itemListElement[1].item, 'https://tools.useoctree.com/tools/pdf-to-latex');
});
