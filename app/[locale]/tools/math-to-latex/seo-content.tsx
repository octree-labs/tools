import { IntroLink } from "@/lib/symbol-intros/ui";
import type { FaqJsonLdItem } from "@/lib/json-ld";
import { LocalizedToolSeoContent } from "@/lib/tool-seo";

/**
 * This page owns image input: handwritten, photographed, scanned and
 * screenshotted math. Typed equations, pasted formulas and plain-English
 * descriptions belong to /tools/equation-to-latex, which it links to.
 */

const steps = [
  {
    title: "Take a clear picture",
    body: "Photograph or screenshot the math: a line from your notebook, a whiteboard, a tablet note, a scanned worksheet or a textbook formula. Crop it to the part you need.",
  },
  {
    title: "Upload it",
    body: "Drop the JPEG, PNG or PDF onto the upload box. The LaTeX streams into the code panel as the AI reads the image.",
  },
  {
    title: "Check the preview and copy",
    body: "Open the preview tab to compare the compiled result with your original, then copy the code, download it, or open it in Octree to keep editing.",
  },
];

const tips = [
  {
    title: "One expression or short block per image",
    body: "The converter is built for equations and short derivations; split a full page of working into several uploads.",
  },
  {
    title: "Write clearly and keep contrast high",
    body: "Dark ink on plain paper, even lighting and a straight-on angle reduce misread symbols such as 1 and l, or x and ×.",
  },
  {
    title: "Screenshots: zoom in before you capture",
    body: "A screenshot of a small on-screen formula is low resolution. Zoom the page or PDF to 150–200% first so subscripts and exponents are legible.",
  },
  {
    title: "Always check the symbols",
    body: "Handwriting recognition makes mistakes. Compare subscripts, exponents and Greek letters in the preview before you use the code.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I convert handwritten math to LaTeX?",
    answer:
      "Upload a photo or scan of the handwritten math as JPEG, PNG or PDF. The AI reads it and returns LaTeX in a complete document that loads amsmath and amssymb, and the preview compiles it so you can check every symbol.",
  },
  {
    question: "How do I convert a math equation to LaTeX online from a photo?",
    answer:
      "Photograph the equation with your phone, crop it to the equation, and upload the image here. Nothing needs installing: the conversion and the PDF preview both run in the browser and on Octree's servers. Keep the camera straight above the page so fraction bars and subscripts are not skewed.",
  },
  {
    question: "Does it read screenshots and scans as well as handwriting?",
    answer:
      "Yes. Printed math from a screenshot, a scanned worksheet or a PDF page converts the same way as handwriting, and usually more accurately because the glyphs are regular. Crop to one equation or a short block for the best result.",
  },
  {
    question: "Does it work with iPad and tablet handwriting?",
    answer:
      "Yes. Export the page or a screenshot from GoodNotes, Notability, OneNote or a similar app as an image, crop it to the equation and upload it.",
  },
  {
    question: "Can I type math instead of uploading an image?",
    answer:
      "This page converts images. To convert typed math, a pasted Word formula or a plain-language description such as \"integral of x squared from 0 to 1\", use the equation to LaTeX converter at tools.useoctree.com/tools/equation-to-latex.",
  },
  {
    question: "Is this online LaTeX converter free?",
    answer:
      "Yes. Converting, previewing, copying and downloading are free and need no account. A free Octree account is only needed to save the result as a project.",
  },
  {
    question: "Will the LaTeX compile in Overleaf?",
    answer:
      "Yes. The output uses standard amsmath notation and compiles with pdfLaTeX on any TeX distribution, including Overleaf and Octree. The preview on this page compiles it with full TeX Live.",
  },
];

export default function MathToLatexSeoContent({ locale }: { locale?: string }) {
  return (
    <LocalizedToolSeoContent
      slug="math-to-latex"
      locale={locale}
      heading="Math to LaTeX converter for handwritten and image equations"
      intro={
        <>
          <p>
            This math to LaTeX converter turns a picture of handwritten or printed math into
            LaTeX code. Upload a photo, scan or screenshot of an equation and a vision AI model
            transcribes fractions, roots, sums, integrals, matrices and Greek letters into
            standard amsmath notation. It is the page for handwritten to LaTeX conversion:
            notebook pages, whiteboard photos, tablet handwriting and textbook screenshots.
          </p>
          <p>
            The result is a complete LaTeX document, and the preview compiles it with a full TeX
            Live distribution on the Octree compile service, using pdfLaTeX. No account is
            needed. It works best on one equation or a few lines at a time; long pages of
            working are better split into several images. If your equation is already typed,
            or you can describe it in words, the{" "}
            <IntroLink href="/tools/equation-to-latex">
              equation to LaTeX converter for typed formulas and plain-English descriptions
            </IntroLink>{" "}
            skips the camera.
          </p>
        </>
      }
      stepsHeading="How to convert a photo of math to LaTeX"
      steps={steps}
      tipsHeading="Tips for accurate handwriting recognition"
      tips={tips}
      faqHeading="Math to LaTeX FAQ"
      faq={faq}
      related={
        <>
          Learn how LaTeX math works in the{" "}
          <IntroLink href="https://www.useoctree.com/learn/mathematical-expressions" external>
            guide to mathematical expressions
          </IntroLink>
          , convert typed math with the{" "}
          <IntroLink href="/tools/equation-to-latex">equation to LaTeX converter</IntroLink>,
          convert a whole scanned paper with{" "}
          <IntroLink href="/tools/pdf-to-latex">PDF to LaTeX</IntroLink>, or look up a command
          in the <IntroLink href="/symbols">LaTeX symbol reference</IntroLink>.
        </>
      }
    />
  );
}
