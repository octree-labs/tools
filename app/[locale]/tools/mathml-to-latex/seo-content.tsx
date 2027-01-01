import KatexPreview from "@/components/KatexPreview";
import { Cmd, IntroLink } from "@/lib/symbol-intros/ui";
import { GuidePre, GuideTable } from "@/lib/template-guides/ui";
import type { FaqJsonLdItem } from "@/lib/json-ld";
import { LocalizedToolSeoContent } from "@/lib/tool-seo";

const inequality = String.raw`\frac{1}{x+1} < 1`;

function WebEquationGuide() {
  return (
    <section id="copy-web-equation" className="scroll-mt-8">
      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        How do I copy an equation from a website to LaTeX?
      </h3>
      <p className="mb-4">
        Right-click the equation. If the page offers the original TeX, paste it into your
        document in math mode. If it offers MathML instead, copy the whole <Cmd>{"<math>"}</Cmd> element,
        replace the example in <strong>MathML Code</strong> above and click{" "}
        <strong>Convert to LaTeX</strong>.
      </p>
      <GuideTable
        headers={["What you see", "What to copy"]}
        rows={[
          [
            <IntroLink key="mathjax" href="https://docs.mathjax.org/en/stable/options/menu.html" external>
              MathJax menu
            </IntroLink>,
            <>
              Under <strong>Show Math As</strong>, use <strong>Original Form</strong> if it
              shows TeX. Otherwise copy <strong>MathML Code</strong>.
            </>,
          ],
          [
            "Browser menu",
            <>
              In desktop Chrome, choose{" "}
              <IntroLink href="https://developer.chrome.com/docs/devtools/dom" external>
                Inspect
              </IntroLink>
              . In Elements, look for embedded TeX first. If there’s none, right-click{" "}
              <Cmd>{"<math>"}</Cmd> and choose <strong>Copy → Copy outerHTML</strong>.
            </>,
          ],
          [
            "Plain text",
            <>
              Paste text like <Cmd>1/(x+1)</Cmd> into the{" "}
              <IntroLink href="/tools/equation-to-latex">typed equation converter</IntroLink>.
            </>,
          ],
          [
            "Image only",
            <>
              Crop a screenshot to the equation and use the{" "}
              <IntroLink href="/tools/math-to-latex">math image converter</IntroLink>.
            </>,
          ],
        ]}
      />

      <h3 className="text-xl font-semibold text-gray-900 mb-3">
        Where does KaTeX keep the original equation?
      </h3>
      <p className="mb-4">
        Right-click the fraction below and choose <strong>Inspect</strong>. If Chrome selects
        a <Cmd>{"<span>"}</Cmd>, you’re looking at the visible part of the formula. By default,{" "}
        <IntroLink href="https://katex.org/docs/options" external>KaTeX</IntroLink> creates
        both HTML and a MathML copy for accessibility.
      </p>
      <figure className="rounded-lg border border-gray-200 bg-white mb-4">
        <KatexPreview latex={inequality} className="text-xl py-2" />
        <figcaption className="border-t border-gray-200 px-4 py-3 text-center text-sm">
          TeX inside the annotation: <Cmd>{inequality}</Cmd>
        </figcaption>
      </figure>
      <p className="mb-4">
        Move up to the enclosing <Cmd>span.katex</Cmd>. Expand <Cmd>katex-mathml</Cmd> instead
        of <Cmd>katex-html</Cmd>, then open <Cmd>{"<math>"}</Cmd> and <Cmd>{"<semantics>"}</Cmd>.
        Find the{" "}
        <IntroLink href="https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Element/annotation" external>
          annotation
        </IntroLink>{" "}
        marked <Cmd>application/x-tex</Cmd>. Copy just the text between its tags, not the
        surrounding spans.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mt-8 mb-3">
        How do I check a conversion without the original TeX?
      </h3>
      <p className="mb-4">
        Here’s the same inequality as MathML without an annotation. Paste this block into the
        converter, including the opening and closing tags.
      </p>
      <GuidePre>{`<math>
  <mfrac>
    <mn>1</mn>
    <mrow>
      <mi>x</mi>
      <mo>+</mo><mn>1</mn>
    </mrow>
  </mfrac>
  <mo>&lt;</mo><mn>1</mn>
</math>`}</GuidePre>
      <p className="mb-4">
        Keep <Cmd>{"&lt;"}</Cmd> in the markup. This{" "}
        <IntroLink href="https://developer.mozilla.org/en-US/docs/Glossary/Character_reference" external>
          character reference
        </IntroLink>{" "}
        stands for <Cmd>{"<"}</Cmd>. In the <strong>Code</strong> tab, look for math equivalent to{" "}
        <Cmd>{inequality}</Cmd>, not the literal text <Cmd>{"&lt;"}</Cmd>.
      </p>
      <p className="mb-4">
        In <strong>Preview</strong>, check that <Cmd>x + 1</Cmd> sits entirely under the bar.
        The second child of{" "}
        <IntroLink href="https://developer.mozilla.org/en-US/docs/Web/MathML/Reference/Element/mfrac" external>
          <Cmd>{"<mfrac>"}</Cmd>
        </IntroLink>{" "}
        is the denominator. Here that’s the whole <Cmd>{"<mrow>"}</Cmd>, so both terms belong
        in the second pair of braces in the{" "}
        <IntroLink href="/symbols/math/fraction">LaTeX fraction</IntroLink>.
      </p>
      <p className="mb-4">
        <strong>Quick check:</strong> set <Cmd>x = 1</Cmd>. The left side should be ½. A misplaced
        brace in <Cmd>{String.raw`\frac{1}{x}+1`}</Cmd> still lets the document compile, but the
        left side becomes 2 and the inequality is false.
      </p>
      <p>
        Choose <strong>Export → Export as LaTeX</strong> for <Cmd>document.tex</Cmd>. For a PDF,
        open <strong>Preview</strong> first, wait for compilation, then choose{" "}
        <strong>Export → Export as PDF</strong>.
      </p>
    </section>
  );
}

const webEquationFaq: FaqJsonLdItem[] = [
  {
    question: "Can I paste a web page URL instead of MathML?",
    answer:
      "No. The converter reads what you paste into MathML Code. It does not open a URL to find equations.",
  },
  {
    question: "Why does the same equation appear twice when I copy it?",
    answer:
      "You may have copied both the visible formula and its accessibility markup. Use the TeX annotation alone or copy one math element.",
  },
];

const steps = [
  {
    title: "Paste the MathML",
    body: (
      <>
        Paste a <Cmd>{"<math>"}</Cmd> element copied from a web page, an export from Word or
        MathType, or MathML from an EPUB or JATS XML file.
      </>
    ),
  },
  {
    title: "Convert to LaTeX",
    body: "Click Convert to LaTeX. The equation comes back inside a complete LaTeX document with amsmath and amssymb loaded.",
  },
  {
    title: "Check the preview",
    body: "Open the Preview tab to compile the document and compare the typeset equation with the original, then copy the math, export the .tex file or PDF, or open it in Octree.",
  },
];

const tips = [
  {
    title: "Copy the whole math element",
    body: (
      <>
        Include everything from <Cmd>{"<math>"}</Cmd> to <Cmd>{"</math>"}</Cmd>. A fragment that
        starts in the middle of an <Cmd>{"<mrow>"}</Cmd> can lose brackets or terms.
      </>
    ),
  },
  {
    title: "Getting MathML out of Word",
    body: "Word stores equations as OMML, not MathML. In Word for Windows, turn on Equation Options > Copy MathML to the clipboard as plain text, then copy the equation and paste it here.",
  },
  {
    title: "Only want the equation",
    body: (
      <>
        Copy the lines between <Cmd>\begin{"{document}"}</Cmd> and <Cmd>\end{"{document}"}</Cmd>{" "}
        into your own file; the preamble only needs <Cmd>\usepackage{"{amsmath,amssymb}"}</Cmd>.
      </>
    ),
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I convert MathML to LaTeX?",
    answer:
      "Paste the MathML markup into the editor and click Convert to LaTeX. Elements such as mfrac, msqrt, msup, msub, mover and mtable are rewritten as \\frac, \\sqrt, superscripts, subscripts, accents and matrices, and the result is shown as a complete LaTeX document you can compile in the Preview tab.",
  },
  {
    question: "Does it support Content MathML?",
    answer:
      "It is built for Presentation MathML, the kind browsers, Word and MathType export. Content MathML (apply, ci, cn) is usually converted too, because an AI model reads the markup, but check the result in the preview.",
  },
  {
    question: "Can I convert several equations at once?",
    answer:
      "Yes. Paste several math elements one after another and they are converted into one document. Each conversion returns up to about 1,500 tokens of LaTeX, so split very long files.",
  },
  {
    question: "Can I convert LaTeX to MathML?",
    answer:
      "Not on this page: the converter is one-way, from MathML to LaTeX. To go the other way, run Pandoc locally (pandoc -f latex -t html --mathml) or paste the LaTeX into a MathJax or KaTeX page and copy the MathML they render. Octree does not currently offer a LaTeX to MathML tool.",
  },
  {
    question: "Is there a MathML editor?",
    answer:
      "The input box is a code editor with XML highlighting, so you can paste MathML, correct a tag and convert again until the preview matches. It does not render MathML visually or let you build equations by clicking; the rendered check is the compiled LaTeX in the Preview tab.",
  },
  {
    question: "Is the MathML to LaTeX converter free?",
    answer:
      "Yes, it is free and needs no account. The conversion uses OpenAI gpt-5.4-nano, and the preview compiles with a full TeX Live distribution, so you can confirm the equation before using it.",
  },
];

export default function MathmlToLatexSeoContent({ locale = "en" }: { locale?: string }) {
  const showWebGuide = locale === "en";
  return (
    <LocalizedToolSeoContent
      slug="mathml-to-latex"
      locale={locale}
      heading="MathML to LaTeX"
      intro={
        showWebGuide ? (
          <p>
            Paste a complete <Cmd>{"<math>"}</Cmd> element to convert MathML into a LaTeX
            document. The converter uses AI, so check the result against the original in{" "}
            <strong>Preview</strong>. If you’re{" "}
            <IntroLink href="#copy-web-equation">copying an equation from a website</IntroLink>,
            look for the original TeX first. You may not need to convert it at all.
          </p>
        ) : (
          <>
            <p>
              This MathML to LaTeX converter turns MathML markup into LaTeX math you can paste into
              a paper. Paste a <Cmd>{"<math>"}</Cmd> element and an AI model (OpenAI gpt-5.4-nano)
              rewrites the tree as amsmath code: <Cmd>{"<mfrac>"}</Cmd> becomes <Cmd>\frac</Cmd>,{" "}
              <Cmd>{"<msqrt>"}</Cmd> becomes <Cmd>\sqrt</Cmd>, <Cmd>{"<msup>"}</Cmd> and{" "}
              <Cmd>{"<msub>"}</Cmd> become superscripts and subscripts, and <Cmd>{"<mtable>"}</Cmd>{" "}
              becomes a matrix or aligned block. Greek letters and operators given as Unicode
              characters usually come back as their LaTeX commands.
            </p>
            <p>
              The output is a complete LaTeX document, and the Preview tab compiles it with a full
              TeX Live distribution on the Octree compile service so you can check every symbol.
              The editor highlights the XML, so it doubles as a simple online MathML editor. Each
              conversion returns up to about 1,500 tokens of LaTeX, plenty for a few equations. It
              is free and needs no account.
            </p>
          </>
        )
      }
      stepsHeading="How to convert MathML to LaTeX"
      steps={steps}
      extraSection={showWebGuide ? <WebEquationGuide /> : undefined}
      tipsHeading="Tips for MathML conversion"
      tips={tips}
      faqHeading="MathML to LaTeX FAQ"
      faq={showWebGuide ? [...webEquationFaq, ...faq] : faq}
      related={
        <>
          Write equations by hand with the{" "}
          <IntroLink href="https://www.useoctree.com/learn/mathematical-expressions" external>
            LaTeX math guide
          </IntroLink>
          , {showWebGuide ? (
            <IntroLink href="/tools/latex-preview">edit the converted LaTeX</IntroLink>
          ) : (
            <>
              convert a picture of an equation with{" "}
              <IntroLink href="/tools/math-to-latex">math to LaTeX</IntroLink>
            </>
          )}, or see all{" "}
          <IntroLink href="/tools/latex-converter">LaTeX converters</IntroLink>.
        </>
      }
    />
  );
}
