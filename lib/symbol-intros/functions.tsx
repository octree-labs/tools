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
  { latex: "f \\colon A \\to B", use: "Function from A to B" },
  { latex: "x \\mapsto x^2", use: "Maps to (function rule)" },
  { latex: "g \\circ f", use: "Composition, g after f" },
  { latex: "f^{-1}", use: "Inverse function" },
  { latex: "\\cong", use: "Isomorphic to" },
  { latex: "\\simeq", use: "Homotopy equivalent, weak isomorphism" },
  { latex: "\\xrightarrow{\\sim}", use: "Isomorphism arrow", pkg: "amsmath" },
  { latex: "\\operatorname{id}_A", use: "Identity map", pkg: "amsmath" },
  { latex: "\\hookrightarrow", use: "Injection, inclusion" },
  { latex: "\\twoheadrightarrow", use: "Surjection", pkg: "amssymb" },
  { latex: "f|_A", use: "Restriction to A" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\DeclareMathOperator*{\\argmax}{arg\\,max}
\\DeclareMathOperator*{\\argmin}{arg\\,min}
\\begin{document}
Let $f \\colon A \\to B$ with $x \\mapsto x^2$ and $(g \\circ f)(x) = g(f(x))$.
\\[
  x^* = \\argmax_{x \\in \\mathcal{X}} f(x), \\quad
  \\iota \\colon A \\hookrightarrow B, \\quad
  \\pi \\colon B \\twoheadrightarrow C
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write function composition in LaTeX?",
    answer:
      "Use \\circ, which is built in: $g \\circ f$ prints g ∘ f, read “g after f”. Write (g \\circ f)(x) = g(f(x)) for the rule. Do not use a lowercase o or \\cdot, which have the wrong size and spacing.",
  },
  {
    question: "How do I write argmax and argmin in LaTeX?",
    answer:
      "Quickly write \\arg\\max_{x} or \\arg\\min_{x} (both \\arg, \\max and \\min are built in). To place the variable underneath the whole operator in display math, load amsmath and declare \\DeclareMathOperator*{\\argmax}{arg\\,max} and \\DeclareMathOperator*{\\argmin}{arg\\,min} in your preamble.",
  },
  {
    question: "How do I write the isomorphism symbol in LaTeX?",
    answer:
      "The standard isomorphism symbol ≅ is \\cong, built in: $G \\cong H$. For a homotopy equivalence or weaker notion use \\simeq (≃), and for an arrow that is an isomorphism use \\xrightarrow{\\sim} from amsmath, or \\cong placed over an arrow with \\xrightarrow{\\cong}.",
  },
  {
    question: "How do I write injective and surjective arrows in LaTeX?",
    answer:
      "An injective (one-to-one) arrow is \\hookrightarrow (↪, built in), a surjective (onto) arrow is \\twoheadrightarrow (↠, requires amssymb), and \\xrightarrow{\\sim} (amsmath) denotes an isomorphism. For a bijection, write f\\colon A \\to B and state that f is bijective; \\leftrightarrow is common for a one-to-one correspondence.",
  },
  {
    question: "How do I write f: A → B in LaTeX?",
    answer:
      "Write f \\colon A \\to B. The \\colon command gives the spacing of punctuation; a plain colon is spaced like a relation and leaves too much room before A. Use \\mapsto for the rule, as in x \\mapsto x^2.",
  },
];

export default function FunctionsIntro() {
  return (
    <IntroSection>
      <IntroH2>Function composition, argmax &amp; mapping symbols in LaTeX</IntroH2>
      <IntroP>
        <IntroLink href="/symbols/operators/composition">Function composition</IntroLink> in LaTeX
        is <Cmd>\circ</Cmd> (<Cmd>g \circ f</Cmd>),{" "}
        <IntroLink href="/symbols/relations/congruent">isomorphism</IntroLink> is{" "}
        <Cmd>\cong</Cmd> (&cong;), a function signature is <Cmd>f \colon A \to B</Cmd>, and an
        element rule is{" "}
        <IntroLink href="/symbols/arrows/maps-to">\mapsto</IntroLink> (<Cmd>x \mapsto x^2</Cmd>)—all
        built into math mode. Click Copy on any row below.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Argmax, argmin &amp; minimal compilable example</IntroH3>
      <IntroP>
        For <Cmd>\arg\max</Cmd> and <Cmd>\arg\min</Cmd> with centered limits underneath in display
        equations, declare them with <Cmd>\DeclareMathOperator*</Cmd> from <Cmd>amsmath</Cmd>.
        Test this snippet in the{" "}
        <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Injections, surjections, piecewise &amp; named functions</IntroH3>
      <IntroP>
        Injections and surjections use <Cmd>\hookrightarrow</Cmd> (built in) and{" "}
        <Cmd>\twoheadrightarrow</Cmd> (<Cmd>amssymb</Cmd>), and an isomorphism arrow is{" "}
        <Cmd>\xrightarrow{"{\\sim}"}</Cmd>. Standard functions (<Cmd>\sin</Cmd>, <Cmd>\cos</Cmd>,{" "}
        <Cmd>\log</Cmd>, <Cmd>\exp</Cmd>, <Cmd>\lim</Cmd>, <Cmd>\ker</Cmd>) are built in and set
        upright; wrap custom names like image or domain in <Cmd>\operatorname{"{im}"}</Cmd> or{" "}
        <Cmd>\DeclareMathOperator</Cmd>.{" "}
        <IntroLink href="/symbols/functions/piecewise-function">Piecewise functions</IntroLink> use
        the <Cmd>cases</Cmd> environment from <Cmd>amsmath</Cmd>. See also{" "}
        <IntroLink href="/symbols/arrows">LaTeX arrows</IntroLink>,{" "}
        <IntroLink href="/symbols/optimization">optimization symbols</IntroLink>, and our guide to{" "}
        <IntroLink href="https://www.useoctree.com/learn/math-functions" external>
          math functions in LaTeX
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
