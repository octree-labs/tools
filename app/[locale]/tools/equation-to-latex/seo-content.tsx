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
import { QuickRefTable, type QuickRefRow } from "@/lib/symbol-intros/ui";
import { getToolSeoTranslation } from "@/lib/tool-seo";

const SITE = "https://tools.useoctree.com";

/**
 * Editorial content rendered below the converter. It is a server component
 * (no hooks) so it is part of the static HTML in every locale. This English
 * copy predates components/ToolSeoContent and keeps its own markup; locales
 * with a translation in lib/tool-seo/locales render that through
 * ToolSeoContent instead.
 *
 * This page targets typed and pasted equations, formulas and plain-English
 * descriptions. Handwritten, photographed and scanned math is the subject of
 * /tools/math-to-latex, which it links to, so the two pages do not compete
 * for the same searches.
 */

const linkClass = "text-blue-600 hover:text-blue-700 underline underline-offset-2";

const commonEquations: QuickRefRow[] = [
  { latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}", use: "Quadratic formula" },
  { latex: "\\frac{a}{b}", use: "Fraction" },
  { latex: "\\int_{a}^{b} f(x)\\,dx", use: "Definite integral" },
  { latex: "\\sum_{i=1}^{n} x_i", use: "Summation" },
  { latex: "\\lim_{x \\to \\infty} f(x)", use: "Limit to infinity" },
  {
    latex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}",
    use: "2×2 matrix",
    pkg: "amsmath",
  },
];

const steps = [
  {
    title: "Type, paste or describe your equation",
    body:
      "Type the equation the way you would say it (\"integral of x squared from 0 to 1\"), paste a formula copied from Word, a PDF or a web page, or write it in calculator notation such as (-b +/- sqrt(b^2 - 4ac)) / (2a). If all you have is a picture, you can also drop in a screenshot; for photos of handwriting, the math to LaTeX converter is built for that.",
  },
  {
    title: "Convert to LaTeX",
    body:
      "Click Convert to LaTeX. The AI reads the equation, recognises fractions, roots, sums, integrals, matrices and Greek letters, and writes standard LaTeX using amsmath, so the output compiles in Overleaf, Octree or any TeX distribution.",
  },
  {
    title: "Check the preview and copy the code",
    body:
      "The rendered equation appears next to the code so you can confirm every symbol. Copy the LaTeX, download it as a .tex file or PDF, or open it in Octree to keep editing.",
  },
];

const useCases = [
  {
    title: "Formulas you can describe but not write",
    body: "Say what the equation is in plain English and get the LaTeX, without looking up \\frac, \\sqrt, \\sum or \\int first.",
  },
  {
    title: "Word equations and web formulas",
    body: "Paste a formula copied from Microsoft Word, Google Docs, a PDF or a web page and turn it into clean, editable LaTeX code.",
  },
  {
    title: "Calculator and code notation",
    body: "Convert expressions written like a^2 + b^2 = c^2 or sum(i=1..n) i^2 into properly typeset math for a paper or problem set.",
  },
  {
    title: "Research papers and theses",
    body: "Move equations from notes, slides or older PDFs into your manuscript as LaTeX you can edit, number and reference.",
  },
  {
    title: "Screenshots of textbook formulas",
    body: "Upload a crop of a textbook or journal page and get the LaTeX behind the formula instead of retyping it.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I convert an equation to LaTeX?",
    answer:
      "Type or paste the equation in plain text or math notation, or describe it in words, then click Convert to LaTeX. The converter returns LaTeX code that uses amsmath and shows a rendered preview so you can check it before copying it into your document.",
  },
  {
    question: "Is this a LaTeX translator?",
    answer:
      "Yes, in the sense most people mean: it translates an equation written in plain English, calculator notation or a Word formula into LaTeX math code. It does not translate the natural-language text of a document; for that, write the text in LaTeX directly and use this tool for the equations.",
  },
  {
    question: "How do I convert to LaTeX from a plain-English description?",
    answer:
      "Write the equation the way you would read it aloud, for example \"the sum from i equals 1 to n of i squared equals n times n plus 1 times 2n plus 1 over 6\", and click Convert to LaTeX. The AI turns that description into \\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6}. Use brackets or the words \"all over\" when a fraction's extent could be read two ways.",
  },
  {
    question: "Can I convert a Microsoft Word equation to LaTeX?",
    answer:
      "Yes. Copy the equation from Word and paste it as text, or screenshot it and drop the PNG/JPEG above. If you copied raw MathML markup from Word or a web page, the dedicated MathML to LaTeX converter handles that markup directly.",
  },
  {
    question: "Can it convert a handwritten equation to LaTeX?",
    answer:
      "It accepts images, so a clear photo of a handwritten equation will usually convert. For handwriting, whiteboard photos, scans and tablet notes, use the math to LaTeX converter at tools.useoctree.com/tools/math-to-latex, which is built around image input and gives tips for accurate recognition.",
  },
  {
    question: "Is the equation to LaTeX converter free?",
    answer:
      "Yes. The converter is free to use and does not require an account. You can copy the LaTeX, download a .tex file or a compiled PDF, or open the result in the Octree editor.",
  },
  {
    question: "Which LaTeX packages does the output need?",
    answer:
      "The generated code uses standard math notation that compiles with the amsmath, amssymb and amsfonts packages. If you download the .tex file, the preamble already includes them, and the output works in Overleaf and every common TeX distribution.",
  },
];

export default function EquationToLatexSeoContent({ locale = "en" }: { locale?: string }) {
  const translated = getToolSeoTranslation("equation-to-latex", locale);
  if (translated) {
    return (
      <ToolSeoContent
        {...translated}
        toolSlug="equation-to-latex"
        locale={locale}
        inLanguage={toLanguageTag(locale)}
      />
    );
  }
  const howToJsonLd = getHowToJsonLd(
    "How to convert an equation to LaTeX",
    steps.map((s) => ({ name: s.title, text: s.body })),
  );
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Octree LaTeX Tools", url: `${SITE}${localizedPath("", locale)}` },
    {
      name: "Equation to LaTeX Converter",
      url: `${SITE}${localizedPath("/tools/equation-to-latex", locale)}`,
    },
  ]);

  return (
    <section className="bg-gray-50">
      <div className="mv-content mx-auto max-w-4xl px-6 pb-20 text-gray-700 leading-relaxed">
        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          How the equation to LaTeX converter works
        </h2>
        <p className="mb-6">
          Convert any equation to LaTeX online in three steps. Type the formula, paste it from
          Word or a web page, or describe it in plain English, and the converter writes clean
          LaTeX you can paste straight into a paper, homework or set of notes. Images work too,
          but if your equation is handwritten or photographed, start from the{" "}
          <Link href="/tools/math-to-latex" className={linkClass}>
            math to LaTeX converter for handwritten and photographed equations
          </Link>
          .
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-12">
          {steps.map((step) => (
            <li key={step.title}>
              <span className="font-medium text-gray-900">{step.title}.</span> {step.body}
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          A LaTeX translator for typed and pasted equations
        </h2>
        <p className="mb-4">
          Think of this page as a LaTeX translator: on one side goes an equation in whatever
          form you have it, on the other comes out LaTeX. You do not need to know that a
          fraction is <code>\frac{"{a}{b}"}</code> or that a square root is{" "}
          <code>\sqrt{"{x}"}</code>; write <code>a/b</code> or &quot;square root of x&quot; and
          the converter chooses the commands. It also understands calculator and programming
          notation (<code>x^2</code>, <code>sqrt()</code>, <code>sum()</code>) and the
          Unicode symbols that Word and Google Docs paste as text (<code>≤</code>,{" "}
          <code>∞</code>, <code>α</code>), so most formulas convert to LaTeX without
          cleaning them up first.
        </p>
        <p className="mb-6">
          Once you have the code, the{" "}
          <Link href="/tools/latex-preview" className={linkClass}>
            online LaTeX equation editor
          </Link>{" "}
          compiles it inside a full document as you type, which is the quickest way to tweak
          spacing, add equation numbers or line up an <code>align</code> block. To convert
          whole files rather than equations, Markdown, HTML, CSV tables and PDFs each have
          their own{" "}
          <Link href="/tools/latex-converter" className={linkClass}>
            LaTeX converter
          </Link>
          .
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          Common LaTeX equations (copy &amp; paste)
        </h2>
        <p className="mb-4">
          Need a standard formula right away? Copy any of these directly into math mode (
          <code>$...$</code> or <code>\[...\]</code>):
        </p>
        <div className="mb-12">
          <QuickRefTable rows={commonEquations} />
        </div>

        <h2 className="text-2xl font-semibold text-gray-900 mb-3">
          What people use it for
        </h2>
        <ul className="list-disc pl-6 space-y-3 mb-12">
          {useCases.map((item) => (
            <li key={item.title}>
              <span className="font-medium text-gray-900">{item.title}.</span> {item.body}
            </li>
          ))}
        </ul>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          Equation to LaTeX FAQ
        </h2>
        <dl className="space-y-6 mb-10">
          {faq.map((item) => (
            <div key={item.question}>
              <dt className="font-semibold text-gray-900 mb-1">{item.question}</dt>
              <dd>{item.answer}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-gray-600">
          Looking for individual commands? Browse{" "}
          <Link href="/symbols/math" className={linkClass}>
            math symbols
          </Link>{" "}
          and{" "}
          <Link href="/symbols/arrows" className={linkClass}>
            LaTeX arrows
          </Link>
          . Convert a photo of handwritten math with the{" "}
          <Link href="/tools/math-to-latex" className={linkClass}>
            math to LaTeX converter
          </Link>
          , convert full papers with{" "}
          <Link href="/tools/pdf-to-latex" className={linkClass}>
            PDF to LaTeX
          </Link>
          , convert MathML with{" "}
          <Link href="/tools/mathml-to-latex" className={linkClass}>
            MathML to LaTeX
          </Link>
          , or compile a full document in the{" "}
          <Link href="/tools/latex-preview" className={linkClass}>
            online LaTeX preview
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
