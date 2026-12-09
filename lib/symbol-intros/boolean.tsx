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
  { latex: "\\land", use: "AND (alias \\wedge)" },
  { latex: "\\lor", use: "OR (alias \\vee)" },
  { latex: "\\lnot", use: "NOT (alias \\neg)" },
  { latex: "\\overline{A}", use: "NOT, bar notation" },
  { latex: "\\oplus", use: "XOR (exclusive or)" },
  { latex: "\\veebar", use: "XOR, logic style", pkg: "amssymb" },
  { latex: "\\barwedge", use: "NAND", pkg: "amssymb" },
  { latex: "\\Rightarrow", use: "Implies" },
  { latex: "\\iff", use: "If and only if (equivalence)" },
  { latex: "\\top", use: "True, 1" },
  { latex: "\\bot", use: "False, 0" },
  { latex: "\\forall x \\, \\exists y", use: "For all, there exists" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\begin{document}
In math mode: $A \\oplus B$ (XOR), $A \\land B$ (AND), $A \\lor B$ (OR), $\\lnot A$ (NOT).
\\[
  A \\oplus B \\iff (A \\land \\lnot B) \\lor (\\lnot A \\land B), \\quad
  \\overline{A \\cdot B} = \\overline{A} + \\overline{B}
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write XOR in LaTeX?",
    answer:
      "Use \\oplus (⊕), which is built into standard LaTeX math mode: $A \\oplus B$. Logic texts sometimes prefer \\veebar (⊻), which requires \\usepackage{amssymb}.",
  },
  {
    question: "How do I write the AND and OR symbols in LaTeX?",
    answer:
      "AND (∧) is \\land or its alias \\wedge, and OR (∨) is \\lor or \\vee. Both are built in and go in math mode: $A \\land B$, $A \\lor B$. NOT is \\lnot or \\neg. In circuit notation you can instead write A \\cdot B for AND, A + B for OR and \\overline{A} for NOT.",
  },
  {
    question: "How do I write NAND, NOR, and XNOR in LaTeX?",
    answer:
      "In logic notation, NAND is \\barwedge (amssymb) or the Sheffer stroke \\uparrow, NOR is \\downarrow, and XNOR is \\odot or \\overline{A \\oplus B}. In digital-circuit algebra, write \\overline{A \\cdot B} for NAND and \\overline{A + B} for NOR (both built in).",
  },
  {
    question: "Which package do I need for boolean algebra symbols in LaTeX?",
    answer:
      "None for the common ones: \\land, \\lor, \\lnot, \\oplus, \\Rightarrow, \\iff, \\top, \\bot, \\forall and \\exists are built in. Load amssymb for \\veebar and \\barwedge, and amsmath for \\implies.",
  },
];

export default function BooleanIntro() {
  return (
    <IntroSection>
      <IntroH2>Boolean algebra &amp; XOR symbols in LaTeX</IntroH2>
      <IntroP>
        <IntroLink href="/symbols/operators/direct-sum">XOR in LaTeX</IntroLink> is{" "}
        <Cmd>\oplus</Cmd> (&oplus;, built in) or <Cmd>\veebar</Cmd> (<Cmd>amssymb</Cmd>). The core
        Boolean connectives are <Cmd>\land</Cmd> (AND, &and;), <Cmd>\lor</Cmd> (OR, &or;),{" "}
        <Cmd>\lnot</Cmd> (NOT, &not;), <Cmd>\top</Cmd> (true) and <Cmd>\bot</Cmd> (false)—all in
        math mode. Click Copy on any row below.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Minimal compilable example</IntroH3>
      <IntroP>
        Add <Cmd>\usepackage{"{amsmath, amssymb}"}</Cmd> only if you need <Cmd>\veebar</Cmd>,{" "}
        <Cmd>\barwedge</Cmd>, <Cmd>\implies</Cmd> or <Cmd>\mathbb{"{B}"}</Cmd>. Try this example in
        the <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Circuit-style notation &amp; truth tables</IntroH3>
      <IntroP>
        Digital-design and circuit texts prefer algebraic notation: <Cmd>A \cdot B</Cmd> or{" "}
        <Cmd>AB</Cmd> for AND, <Cmd>A + B</Cmd> for OR, and an overbar for negation—
        <Cmd>\overline{"{A}"}</Cmd> for an expression or <Cmd>\bar{"{A}"}</Cmd> for one letter.{" "}
        <IntroLink href="/symbols/boolean/de-morgan">De Morgan&rsquo;s law</IntroLink> reads{" "}
        <Cmd>\overline{"{A \\cdot B}"} = \overline{"{A}"} + \overline{"{B}"}</Cmd>. For truth
        tables, wrap connectives inside <Cmd>$...$</Cmd> inside a standard <Cmd>tabular</Cmd>{" "}
        environment. See also <IntroLink href="/symbols/logic">logic symbols</IntroLink>,{" "}
        <IntroLink href="/symbols/quantifiers">quantifiers</IntroLink>, and our guide to{" "}
        <IntroLink href="https://www.useoctree.com/learn/mathematical-expressions" external>
          mathematical expressions in LaTeX
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
