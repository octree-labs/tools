import { CompilableExample, IntroLink } from "@/lib/symbol-intros/ui";
import type { FaqJsonLdItem } from "@/lib/json-ld";
import { LocalizedToolSeoContent } from "@/lib/tool-seo";

const tikzStarter = `\\documentclass[tikz,border=6pt]{standalone}
\\usetikzlibrary{arrows.meta, positioning}
\\begin{document}
\\begin{tikzpicture}[node distance=1.8cm, box/.style={draw, rounded corners, minimum width=2cm, minimum height=0.9cm}]
  \\node[box] (a) {Input};
  \\node[box, right=of a] (b) {Process};
  \\node[box, right=of b] (c) {Output};
  \\draw[-{Stealth}] (a) -- (b);
  \\draw[-{Stealth}] (b) -- (c);
\\end{tikzpicture}
\\end{document}`;

const steps = [
  {
    title: "Describe the diagram",
    body: "Name the nodes, how they connect and the layout, for example \"a flowchart with Start, Process and End connected left to right\".",
  },
  {
    title: "Generate TikZ",
    body: "The AI writes a complete LaTeX document with a commented tikzpicture and the TikZ libraries it needs.",
  },
  {
    title: "Preview and edit",
    body: "Check the compiled diagram in the preview tab. To change the code by hand, paste it into the online LaTeX editor or open it in Octree.",
  },
];

const tips = [
  {
    title: "Be concrete",
    body: "Give node labels, shapes, arrow directions and colours. Saying \"left to right\" or \"top to bottom\" fixes most layout problems.",
  },
  {
    title: "Iterate in small steps",
    body: "Generate a simple version first, then ask for one change at a time in Octree instead of rewriting the prompt from scratch.",
  },
  {
    title: "Use pgfplots for graphs of functions",
    body: "For axes, function plots and charts from data, the pgfplots generator produces cleaner code than raw TikZ.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "Can I use TikZ online without installing LaTeX?",
    answer:
      "Yes. The TikZ generator writes the code and compiles it on Octree's servers with a full TeX Live distribution, so the diagram preview works in the browser with nothing installed.",
  },
  {
    question: "Is there an online TikZ editor with live preview?",
    answer:
      "Generated code is read-only on this page. Paste it into the free online LaTeX editor at tools.useoctree.com/tools/latex-preview, which recompiles as you type, or open it in Octree to edit it with AI and save it as a project.",
  },
  {
    question: "What kinds of TikZ diagrams can it generate?",
    answer:
      "Flowcharts, trees, graphs and networks, block diagrams, state machines, neural network sketches, Venn diagrams, commutative diagrams and geometric figures. Highly detailed technical drawings usually need manual editing afterwards.",
  },
  {
    question: "Is the TikZ generator free?",
    answer:
      "Yes. Generating, previewing, copying and downloading the code needs no account. A free Octree account is only needed to save the diagram as a project.",
  },
  {
    question: "Can it generate tikz-cd commutative diagrams and pgfplots graphs?",
    answer:
      "Yes—mention tikz-cd in your prompt for commutative diagrams with labeled arrows. For data charts, axes and function plots, our dedicated pgfplots generator produces cleaner code.",
  },
  {
    question: "Will the code work in Overleaf?",
    answer:
      "Yes. The output is a standard LaTeX document that loads tikz and standard TikZ libraries, and compiles with pdfLaTeX, so it works in Overleaf, Octree and local TeX distributions.",
  },
];

export default function TikzGeneratorSeoContent({ locale }: { locale?: string }) {
  return (
    <LocalizedToolSeoContent
      slug="tikz-generator"
      locale={locale}
      heading="TikZ online generator & diagram maker"
      intro={
        <>
          <p>
            This TikZ online generator writes TikZ code from a plain-English description of a
            diagram. It produces a complete LaTeX document with a commented tikzpicture and the
            libraries it needs, such as positioning, arrows.meta and shapes, so you get a working
            starting point instead of a blank page. Use it as a LaTeX diagram generator for
            flowcharts, block diagrams and state machines, or as a LaTeX graph generator for
            trees, networks and other node-and-edge drawings; plots of functions and data are
            better served by the pgfplots generator.
          </p>
          <p>
            The preview compiles the code with a full TeX Live distribution on the Octree compile
            service, using pdfLaTeX. No account is needed. The generated code is read-only here;
            for an online TikZ editor with live preview, paste it into the LaTeX editor or open it
            in Octree, where a free account saves it.
          </p>
        </>
      }
      stepsHeading="How to create a TikZ diagram online"
      steps={steps}
      extraSection={
        <>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Minimal TikZ flowchart template</h3>
          <p className="mb-3">
            Want a quick standalone starting point to edit in the{" "}
            <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>? Copy this
            minimal TikZ diagram:
          </p>
          <CompilableExample code={tikzStarter} />
        </>
      }
      tipsHeading="Tips for better TikZ diagrams"
      tips={tips}
      faqHeading="TikZ generator FAQ"
      faq={faq}
      related={
        <>
          Turn a sketch into TikZ with{" "}
          <IntroLink href="/tools/image-to-tikz">image to TikZ</IntroLink>, plot functions with the{" "}
          <IntroLink href="/tools/pgfplots-generator">PGFPlots generator</IntroLink>, convert
          Mermaid charts via <IntroLink href="/tools/mermaid-to-latex">Mermaid to LaTeX</IntroLink>,
          browse <IntroLink href="/symbols/arrows">LaTeX arrow symbols</IntroLink>, or edit TikZ
          live in the <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>.
        </>
      }
    />
  );
}
