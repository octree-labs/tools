import { IntroLink } from "@/lib/symbol-intros/ui";
import type { FaqJsonLdItem } from "@/lib/json-ld";
import { LocalizedToolSeoContent } from "@/lib/tool-seo";

const steps = [
  {
    title: "Check arXiv first",
    body: (
      <>
        If the PDF is an arXiv paper, the authors&apos; original LaTeX source is usually available.
        Extract it directly with our{" "}
        <IntroLink href="/tools/arxiv-to-latex">arXiv to LaTeX tool</IntroLink> or download it from
        the TeX Source link on the paper&apos;s arXiv page instead of converting the PDF.
      </>
    ),
  },
  {
    title: "Upload the PDF",
    body: "Drop a PDF of up to 3 MB and 20 pages into the converter above. AI reads the text and math and returns a complete LaTeX document that loads amsmath, and the preview compiles it so you can compare it with the original.",
  },
  {
    title: "Convert longer files in parts",
    body: (
      <>
        For a long PDF, split out the pages you need, or screenshot a single equation block and use
        the <IntroLink href="/tools/equation-to-latex">equation to LaTeX converter</IntroLink>.
      </>
    ),
  },
  {
    title: "Assemble and edit",
    body: (
      <>
        Paste the pieces into the{" "}
        <IntroLink href="/tools/latex-preview">online LaTeX preview &amp; editor</IntroLink> to fix
        them with a live PDF preview, or open them in Octree to save the document as a project.
      </>
    ),
  },
];

const tips = [
  {
    title: "Figures are not extracted",
    body: (
      <>
        Images and plots in the PDF are not recreated as LaTeX. Add them back with{" "}
        <code>\includegraphics</code>, or redraw diagrams with{" "}
        <IntroLink href="/tools/image-to-tikz">image to TikZ</IntroLink>.
      </>
    ),
  },
  {
    title: "Proofread the math",
    body: "Compare equation signs and subscripts, each table cell and references against the original PDF. A successful compile confirms that the code renders, not that the content is accurate.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I convert a PDF to LaTeX?",
    answer:
      "This converter recreates text and math as LaTeX rather than recovering the original source. For arXiv papers, download the original source from the TeX Source link on the paper's arXiv page when available. For other PDFs, upload the file (up to 3 MB and 20 pages) to the converter on this page, then check the compiled preview against the original.",
  },
  {
    question: "Is converting a PDF to LaTeX free?",
    answer:
      "Yes. PDF conversion and the compiled preview on this page are free and need no account. Saving the result as a project in the Octree editor requires an account and is subject to onboarding and plan requirements, which may include a paid plan.",
  },
  {
    question: "How well does it convert PDF equations and tables to LaTeX code?",
    answer:
      "Inline math, displayed equations, matrices, fractions, Greek letters and standard tables are reconstructed using amsmath and tabular environments. Always review complex multi-column tables and dense subscripts against the compiled preview.",
  },
  {
    question: "Can I convert a whole paper or thesis?",
    answer:
      "The converter takes PDFs of up to 3 MB and 20 pages, and output length per conversion is limited, so a thesis is best converted a chapter at a time. Papers on arXiv are better downloaded from their original source.",
  },
  {
    question: "Does the result keep the exact layout of the PDF?",
    answer:
      "No. The text, headings and math are recreated as clean, editable LaTeX; fonts, spacing, page layout and images are not copied.",
  },
  {
    question: "Can scanned PDFs be converted?",
    answer:
      "Clear scans of printed or neatly handwritten pages can work. Low-resolution, skewed or faint scans lead to misread symbols, so check the result carefully.",
  },
];

export default function PdfToLatexSeoContent({ locale }: { locale?: string }) {
  return (
    <LocalizedToolSeoContent
      slug="pdf-to-latex"
      locale={locale}
      heading="Convert PDF to LaTeX online"
      intro={
        <>
          <p>
            This converter recreates the text and math in a PDF as editable LaTeX rather than
            recovering the original source. How you do that
            depends on where the PDF came from: arXiv papers usually come with their original
            source, and for everything else the converter on this page recreates the LaTeX with
            AI.
          </p>
          <p>
            Upload a PDF of up to 3 MB and 20 pages and get a complete LaTeX document back,
            compiled with a full TeX Live distribution on the Octree compile service so you can
            check it. No account is needed. The result does not keep the original fonts, page
            layout or images, and long documents are best converted a section at a time.
          </p>
        </>
      }
      stepsHeading="How to convert a PDF to LaTeX"
      steps={steps}
      tipsHeading="Tips before you convert"
      tips={tips}
      faqHeading="PDF to LaTeX FAQ"
      faq={faq}
      related={
        <>
          Pull original source from arXiv with{" "}
          <IntroLink href="/tools/arxiv-to-latex">arXiv to LaTeX</IntroLink>, convert screenshots
          with the{" "}
          <IntroLink href="/tools/equation-to-latex">equation to LaTeX converter</IntroLink>, edit
          the result in the{" "}
          <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>, or look up
          commands in the <IntroLink href="/symbols">LaTeX symbol reference</IntroLink>.
        </>
      }
    />
  );
}
