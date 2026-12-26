import Link from "next/link";
import { ToolSeoContent } from "@/components/ToolSeoContent";
import {
  getBreadcrumbJsonLd,
  getFaqJsonLd,
  getHowToJsonLd,
  serializeJsonLd,
  type FaqJsonLdItem,
} from "@/lib/json-ld";
import { localizedPath, toLanguageTag } from "@/lib/seo";
import { getToolSeoTranslation } from "@/lib/tool-seo";

const SITE = "https://tools.useoctree.com";

/**
 * Editorial content rendered below the word counter. It is a server component
 * (no hooks) so it is part of the static HTML in every locale. This English
 * copy predates components/ToolSeoContent and keeps its own markup; locales
 * with a translation in lib/tool-seo/locales render that through
 * ToolSeoContent instead, with "What is counted" as its tips list.
 */

const linkClass = "text-blue-600 hover:text-blue-700 underline underline-offset-2";

const counted = [
  {
    title: "Text",
    body:
      "Words in paragraphs, lists and footnotes, including the text inside formatting commands such as \\textbf{...} and \\emph{...}. This is the main number most word limits refer to.",
  },
  {
    title: "Headers",
    body:
      "Words in \\section, \\subsection, \\chapter and similar headings, reported separately so you can include or exclude them.",
  },
  {
    title: "Captions",
    body: "Words in figure and table captions written with \\caption{...}, also reported separately.",
  },
  {
    title: "Not counted",
    body:
      "Commands and their options, labels, references and citation keys (\\label, \\ref, \\cite), comments after %, and math: inline $...$ and displayed equations are formulas, not words, so an equation never inflates the total.",
  },
];

const steps = [
  {
    title: "Paste your LaTeX source",
    body:
      "Paste the whole .tex file, preamble included, or just the section you want to measure into the editor.",
  },
  {
    title: "Let it count",
    body:
      "The count updates automatically as you type. Your source is run through texcount, the counter that ships with TeX Live and that Overleaf uses, so commands and markup are stripped correctly.",
  },
  {
    title: "Read the breakdown",
    body:
      "See the total word count plus separate numbers for body text, headers and captions, and use the one your journal, course or thesis office asks for.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I get a word count in LaTeX?",
    answer:
      "Paste your .tex source into the LaTeX word counter above and the count appears straight away, with separate totals for body text, headers and captions. Offline, run texcount on the file from the command line: texcount -inc -total main.tex.",
  },
  {
    question: "Does LaTeX have a built-in word count?",
    answer:
      "No. LaTeX typesets text but has no command that reports a word count, and counting the words of the .tex file with an ordinary word counter overstates the total because every \\command, label and equation is counted too. The usual answer is texcount, a Perl script shipped with TeX Live and MiKTeX that understands LaTeX markup; this page runs it for you in the browser.",
  },
  {
    question: "How do I count words in Overleaf?",
    answer:
      "Compile the project, then open the Menu in the top left and click Word Count. Overleaf runs texcount on your main .tex file and shows words in text, headers and captions, plus the number of math formulas. If you only want the count for one chapter, or Overleaf's count looks off, paste that file's source into the counter above, which runs the same texcount engine.",
  },
  {
    question: "Does the LaTeX word count include equations?",
    answer:
      "No. Inline math such as $E = mc^2$ and displayed equations are treated as formulas rather than words, so they are not added to the word count. texcount tallies formulas separately rather than as words.",
  },
  {
    question: "How does this compare to texcount and Overleaf's word count?",
    answer:
      "It runs texcount, the Perl script shipped with TeX Live and MiKTeX, so the numbers match texcount -total on your machine; Overleaf's word count is also built on texcount, so totals should agree closely. The difference is that you do not need a local TeX installation or an account.",
  },
  {
    question: "Are the bibliography and comments included in the word count?",
    answer:
      "No. Comments after % are ignored, and texcount skips the bibliography by default, so references from \\bibliography or a thebibliography environment are not counted. Citation keys inside \\cite{...} are not counted as words either.",
  },
];

export default function LatexWordCounterSeoContent({ locale = "en" }: { locale?: string }) {
  const translated = getToolSeoTranslation("latex-word-counter", locale);
  if (translated) {
    return (
      <ToolSeoContent
        {...translated}
        toolSlug="latex-word-counter"
        locale={locale}
        inLanguage={toLanguageTag(locale)}
      />
    );
  }
  const howToJsonLd = getHowToJsonLd(
    "How to count words in LaTeX",
    steps.map((s) => ({ name: s.title, text: s.body })),
  );
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Octree LaTeX Tools", url: `${SITE}${localizedPath("", locale)}` },
    { name: "LaTeX Word Count", url: `${SITE}${localizedPath("/tools/latex-word-counter", locale)}` },
  ]);
  return (
    <section className="bg-gray-50">
      <div className="mv-content mx-auto max-w-4xl px-6 pb-20 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">LaTeX word count online</h2>
        <p className="mb-6">
          Counting words in LaTeX is harder than in a word processor: a raw word count of a .tex
          file also counts commands like <code>\begin&#123;itemize&#125;</code>, labels and
          equations. This free LaTeX word counter reads the source the way a TeX-aware tool
          should, ignoring markup and math, and gives you a word count of the text a reader
          actually sees. It runs texcount, the same program behind Overleaf&apos;s word count,
          so you can use it for a single chapter, a file from an Overleaf project, or a
          document you are editing locally.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">What is counted</h2>
        <ul className="list-disc pl-6 space-y-3 mb-12">
          {counted.map((item) => (
            <li key={item.title}>
              <span className="font-medium text-gray-900">{item.title}.</span> {item.body}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          How to count words in LaTeX
        </h2>
        <ol className="list-decimal pl-6 space-y-3 mb-12">
          {steps.map((step) => (
            <li key={step.title}>
              <span className="font-medium text-gray-900">{step.title}.</span> {step.body}
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          How to count words in Overleaf
        </h2>
        <p className="mb-4">
          Overleaf has a word count built in. Compile the project, open the <strong>Menu</strong>{" "}
          in the top left corner and choose <strong>Word Count</strong>. Overleaf runs texcount
          on the main .tex file of the project and reports words in text, headers and captions,
          along with the number of inline and display formulas; the text, headers and captions
          figures are the same breakdown you see on this page.
        </p>
        <p className="mb-4">
          Its limits are texcount&apos;s limits. The count covers the main document and the
          files it pulls in with <code>\input</code> and <code>\include</code>; a chapter file
          that is not referenced from the main file is not counted, and there is no way to
          count one chapter on its own. Text produced by your own macros can be skipped or
          counted twice depending on how the macro is written, and words inside unusual
          environments may be treated as markup. The bibliography is left out.
        </p>
        <p className="mb-12">
          When you need the count for one chapter, want to check a figure Overleaf gives you,
          or are working outside Overleaf, paste the .tex source into the counter above. It
          runs the same texcount engine, so the totals are comparable, and you can paste any
          subset of the document.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          Count words in LaTeX from the command line
        </h2>
        <p className="mb-4">
          With TeX Live or MiKTeX installed, texcount is already on your machine. Run it on the
          main file; <code>-inc</code> follows <code>\input</code> and <code>\include</code>,
          and <code>-total</code> prints one combined figure instead of a per-file breakdown:
        </p>
        <pre className="mb-4 p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 overflow-x-auto">
          <code>{`texcount main.tex
texcount -inc -total main.tex
texcount -inc -total -sum main.tex   # one number: text + headers + captions`}</code>
        </pre>
        <p className="mb-4">
          A rougher alternative is to strip the markup with <code>detex</code> and count what is
          left with <code>wc</code>. It ignores the distinction between body text, headings and
          captions, and it handles math less carefully than texcount, but it works anywhere{" "}
          <code>wc</code> does:
        </p>
        <pre className="mb-4 p-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-800 overflow-x-auto">
          <code>{`detex main.tex | wc -w`}</code>
        </pre>
        <p className="mb-12">
          If you would rather count the words a reader sees, compile to PDF and run{" "}
          <code>pdftotext main.pdf - | wc -w</code>; that total includes headings, captions,
          page numbers and the bibliography, so it is usually higher than texcount&apos;s text
          count.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">LaTeX word count FAQ</h2>
        <dl className="space-y-6 mb-10">
          {faq.map((item) => (
            <div key={item.question}>
              <dt className="font-semibold text-gray-900 mb-1">{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-gray-600">
          Need to edit and compile your paper? Open it in the{" "}
          <Link href="/tools/latex-preview" className={linkClass}>
            online LaTeX preview
          </Link>
          , export a .docx with the{" "}
          <Link href="/tools/latex-to-word" className={linkClass}>
            LaTeX to Word converter
          </Link>
          , extract source from a PDF with{" "}
          <Link href="/tools/pdf-to-latex" className={linkClass}>
            PDF to LaTeX
          </Link>
          , or browse the{" "}
          <Link href="/symbols" className={linkClass}>
            LaTeX symbol reference
          </Link>
          .
        </p>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(getFaqJsonLd(faq)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(howToJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
        />
      </div>
    </section>
  );
}
