import type { FaqJsonLdItem } from "@/lib/json-ld";
import {
  Cmd,
  CompilableExample,
  IntroFaq,
  IntroH2,
  IntroH3,
  IntroLink,
  IntroP,
  IntroSection,
  QuickRefTable,
  type QuickRefRow,
} from "./ui";

export const quickRef: QuickRefRow[] = [
  { latex: "\\rightarrow", use: "Right arrow" },
  { latex: "\\to", use: "Maps to a set, limits (x \u2192 \u221e)" },
  { latex: "\\leftarrow", use: "Left arrow, assignment" },
  { latex: "\\leftrightarrow", use: "Left-right arrow (both directions)" },
  { latex: "\\Rightarrow", use: "Implies (double arrow)" },
  { latex: "\\Leftrightarrow", use: "If and only if" },
  { latex: "\\mapsto", use: "Function rule, x \u21a6 x\u00b2" },
  { latex: "\\longrightarrow", use: "Long right arrow" },
  { latex: "\\uparrow", use: "Up arrow" },
  { latex: "\\downarrow", use: "Down arrow" },
  { latex: "\\hookrightarrow", use: "Injection, inclusion" },
  {
    latex: "\\xrightarrow{f}",
    use: "Arrow with text above, stretches to fit",
    pkg: "amsmath",
  },
];

const specializedArrows: QuickRefRow[] = [
  { latex: "\\dashv", use: "Blunt / inhibition bar (left-pointing T-bar)" },
  { latex: "\\mathrel{-\\!\\vert}", use: "Inline inhibition arrow (blunt right end, math mode)" },
  { latex: "\\multimap", use: "Linear implication / ball-ended arrow", pkg: "amssymb" },
  { latex: "\\overleftrightarrow{AB}", use: "Double-headed arrow over line AB", pkg: "amsmath" },
  { latex: "\\overrightarrow{AB}", use: "Right arrow over ray or vector AB" },
  { latex: "\\twoheadrightarrow", use: "Surjective / double-headed right arrow", pkg: "amssymb" },
  { latex: "\\rightleftharpoons", use: "Reversible chemical equilibrium harpoons" },
  { latex: "\\rightleftarrows", use: "Two opposing full arrows", pkg: "amssymb" },
  { latex: "\\nrightarrow", use: "Negated right arrow", pkg: "amssymb" },
  { latex: "\\textrightarrow", preview: "\\rightarrow", use: "Right arrow in plain text mode (no $ needed)" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\begin{document}
In running text: $A \\rightarrow B$ or \\textrightarrow{} in text mode.
\\[
  f \\colon A \\to B, \\quad x \\mapsto x^2, \\quad
  A \\xrightarrow{f} B, \\quad P \\Rightarrow Q
\\]
\\end{document}`;

const inhibitionTikzExample = `\\documentclass{article}
\\usepackage{tikz}
\\usetikzlibrary{arrows.meta}
\\begin{document}
\\begin{tikzpicture}
  \\node (A) at (0,0) {Gene A};
  \\node (B) at (3,0) {Gene B};
  \\draw[-{Bar}] (A) -- (B); % blunt inhibition arrow
\\end{tikzpicture}
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write an arrow in LaTeX?",
    answer:
      "Arrows are math symbols, so put them in math mode: $\\rightarrow$ (or the shorthand $\\to$) gives a right arrow, $\\leftarrow$ a left arrow and $\\leftrightarrow$ a left-right arrow. Capitalising the first letter gives the double-line version, for example \\Rightarrow and \\Leftrightarrow. None of these need a package.",
  },
  {
    question: "How do I write an inhibition arrow in LaTeX?",
    answer:
      "In inline math, use \\dashv (⊣) or the blunt arrow \\mathrel{-\\!\\vert} with no extra package, or \\multimap (⊸) with amssymb. For biology and pathway diagrams in TikZ, load \\usepackage{tikz} and \\usetikzlibrary{arrows.meta}, then draw a blunt T-bar arrow with \\draw[-{Bar}] (A) -- (B);.",
  },
  {
    question: "How do I write a double arrow in LaTeX?",
    answer:
      "Use \\Rightarrow for \u21d2, \\Leftarrow for \u21d0 and \\Leftrightarrow for \u21d4. In logic, \\implies (amsmath) and the built-in \\iff give the same arrows with wider spacing. For two stacked opposing arrows use \\rightleftarrows (amssymb) or \\rightleftharpoons for chemical equilibria.",
  },
  {
    question: "How do I make a long arrow or put text above an arrow in LaTeX?",
    answer:
      "Prefix the name with long: \\longrightarrow, \\longleftarrow and \\longleftrightarrow, or \\Longrightarrow and \\Longleftrightarrow for double arrows, and \\longmapsto for a long maps-to arrow. If the arrow needs a label above or below, load amsmath and use \\xrightarrow[below]{above} or \\xleftarrow[below]{above}, which stretch to fit.",
  },
  {
    question: "How do I put a double arrow over letters like AB in LaTeX?",
    answer:
      "Load \\usepackage{amsmath} and write \\overleftrightarrow{AB} for a line with arrows at both ends, or use the built-in \\overrightarrow{AB} for a ray or vector.",
  },
  {
    question: "How do I use an arrow in text mode in LaTeX?",
    answer:
      "Writing \\rightarrow outside math mode causes a \u201cMissing $ inserted\u201d error. Either wrap it as $\\rightarrow$, or use the text-mode commands \\textrightarrow, \\textleftarrow, \\textuparrow and \\textdownarrow, which are part of the modern LaTeX kernel and match the surrounding text font.",
  },
];

export default function ArrowsIntro() {
  return (
    <IntroSection>
      <IntroH2>Most used LaTeX arrows (copy &amp; paste)</IntroH2>
      <IntroP>
        To write an arrow in LaTeX, put the direction command in math mode:{" "}
        <Cmd>$\rightarrow$</Cmd> (or <Cmd>$\to$</Cmd>) for &rarr;, <Cmd>$\leftarrow$</Cmd> for &larr;,{" "}
        <Cmd>$\leftrightarrow$</Cmd> for &harr;, and <Cmd>$\Rightarrow$</Cmd> for the double arrow
        &rArr;. Click any command below to open its full guide, or click Copy to grab the LaTeX.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Inhibition arrows, over-arrows &amp; specialized variants</IntroH3>
      <IntroP>
        For biology pathway inhibition arrows (blunt T-bar), geometry lines like{" "}
        <Cmd>\overleftrightarrow{"{AB}"}</Cmd>, surjective maps (<Cmd>\twoheadrightarrow</Cmd>) and
        text-mode arrows, use these commands:
      </IntroP>
      <QuickRefTable rows={specializedArrows} />

      <IntroH3>Inhibition arrow in LaTeX (TikZ &amp; math mode)</IntroH3>
      <IntroP>
        Standard math fonts have <Cmd>\dashv</Cmd> (&dashv;) and you can build a simple inline
        blunt arrow with <Cmd>A \mathrel{"{-\\!\\vert}"} B</Cmd> (no package required). In
        regulatory networks and biological pathways, the cleanest inhibition arrow uses TikZ with
        the <Cmd>arrows.meta</Cmd> library and the <Cmd>Bar</Cmd> tip:
      </IntroP>
      <CompilableExample code={inhibitionTikzExample} />
      <IntroP>
        Need a multi-node pathway diagram? Describe it in plain English in our{" "}
        <IntroLink href="/tools/tikz-generator">TikZ online generator</IntroLink> or test snippets
        live in the <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>.
      </IntroP>

      <IntroH3>Minimal compilable example (math mode vs text mode)</IntroH3>
      <IntroP>
        Every arrow command in the main table is math-mode only: writing <Cmd>\rightarrow</Cmd>{" "}
        outside <Cmd>$...$</Cmd> triggers <Cmd>Missing $ inserted</Cmd>. In running text either
        wrap it as <Cmd>$\to$</Cmd> or use the built-in text commands <Cmd>\textrightarrow</Cmd>{" "}
        and <Cmd>\textleftarrow</Cmd>. Load <Cmd>\usepackage{"{amsmath, amssymb}"}</Cmd> for{" "}
        <Cmd>\xrightarrow</Cmd>, <Cmd>\implies</Cmd>, <Cmd>\overleftrightarrow</Cmd>,{" "}
        <Cmd>\twoheadrightarrow</Cmd> and <Cmd>\nrightarrow</Cmd>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Which arrow to use</IntroH3>
      <IntroP>
        Use the{" "}
        <IntroLink href="/symbols/arrows/right-arrow">right arrow</IntroLink>{" "}
        (<Cmd>\rightarrow</Cmd> or <Cmd>\to</Cmd>) for limits (<Cmd>x \to \infty</Cmd>) and
        function domains (<Cmd>f \colon A \to B</Cmd>), and{" "}
        <IntroLink href="/symbols/arrows/maps-to">maps to</IntroLink> (<Cmd>\mapsto</Cmd>) for
        element rules (<Cmd>x \mapsto x^2</Cmd>). For logical implication and equivalence, use{" "}
        <IntroLink href="/symbols/arrows/right-arrow-double">double right arrow</IntroLink>{" "}
        (<Cmd>\Rightarrow</Cmd> / <Cmd>\implies</Cmd>) and{" "}
        <IntroLink href="/symbols/arrows/left-right-arrow-double">double left-right arrow</IntroLink>{" "}
        (<Cmd>\Leftrightarrow</Cmd> / <Cmd>\iff</Cmd>), or{" "}
        <IntroLink href="/symbols/arrows/left-right-arrow">left-right arrow</IntroLink>{" "}
        (<Cmd>\leftrightarrow</Cmd>) for correspondences. For mapping notation see{" "}
        <IntroLink href="/symbols/functions">function &amp; mapping symbols</IntroLink>; for the
        meaning behind each arrow outside LaTeX, see our guide to{" "}
        <IntroLink href="https://www.useoctree.com/blog/arrow-symbols-meaning-how-to-type" external>
          arrow symbols and how to type them
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions about LaTeX arrows</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
