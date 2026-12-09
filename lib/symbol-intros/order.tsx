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
  { latex: "<", use: "Less than (type it directly)" },
  { latex: ">", use: "Greater than (type it directly)" },
  { latex: "\\leq", use: "Less than or equal to (alias \\le)" },
  { latex: "\\geq", use: "Greater than or equal to (alias \\ge)" },
  { latex: "\\neq", use: "Not equal to (alias \\ne)" },
  { latex: "\\ll", use: "Much less than" },
  { latex: "\\gg", use: "Much greater than" },
  { latex: "\\leqslant", use: "Less than or equal to, slanted", pkg: "amssymb" },
  { latex: "\\lesssim", use: "Less than or approximately", pkg: "amssymb" },
  { latex: "\\not<", use: "Not less than" },
  { latex: "\\nleq", use: "Not less than or equal to", pkg: "amssymb" },
  { latex: "\\prec", use: "Precedes (partial order); \\succ for succeeds" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amssymb}
\\begin{document}
In text mode use \\textless{} and \\textgreater{}, or math mode: $a < b \\leq c$.
\\[
  x \\leqslant y, \\quad \\epsilon \\ll 1, \\quad u \\prec v, \\quad a \\nleq b
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write less than or equal to in LaTeX?",
    answer:
      "Write \\leq, or its shorter alias \\le, in math mode: $a \\leq b$. Greater than or equal to is \\geq or \\ge. Both are built in. For the slanted style common in European texts, load amssymb and use \\leqslant and \\geqslant.",
  },
  {
    question: "How do I type the less than symbol in LaTeX?",
    answer:
      "In math mode type < directly: $a < b$. In running text outside math mode, the default OT1 font encoding prints ¡ instead of <, so either wrap it as $<$ or use \\textless (and \\textgreater for >), or load \\usepackage[T1]{fontenc}.",
  },
  {
    question: "How do I write much less than (≪) or curly less than (≺) in LaTeX?",
    answer:
      "Much less than is \\ll (≪) and much greater than is \\gg (≫), both built in. For curly less-than / precedes in partial orders use \\prec (≺) and \\preceq (⪯), also built in, or \\lll and \\preccurlyeq with \\usepackage{amssymb}.",
  },
  {
    question: "How do I write not less than or not equal in LaTeX?",
    answer:
      "Not equal is \\neq or \\ne. For the other relations, put \\not in front of the symbol, as in \\not<, or load amssymb for the dedicated negations \\nless, \\ngtr, \\nleq and \\ngeq, which look cleaner than a stacked slash.",
  },
  {
    question: "What is the difference between \\leq and \\le in LaTeX?",
    answer:
      "None: \\le is an alias of \\leq and both print ≤, just as \\ge is an alias of \\geq and \\ne an alias of \\neq. Use whichever you prefer, consistently.",
  },
];

export default function OrderIntro() {
  return (
    <IntroSection>
      <IntroH2>Less than, greater than and less than or equal to in LaTeX</IntroH2>
      <IntroP>
        In LaTeX math mode, type <Cmd>&lt;</Cmd> and <Cmd>&gt;</Cmd> directly.{" "}
        <IntroLink href="/symbols/math/less-than-or-equal">Less than or equal to</IntroLink> is{" "}
        <Cmd>\leq</Cmd> (or <Cmd>\le</Cmd>), greater than or equal to is <Cmd>\geq</Cmd> (
        <Cmd>\ge</Cmd>), not equal is <Cmd>\neq</Cmd>, and much-less-than is <Cmd>\ll</Cmd>—all
        built in. Slanted (<Cmd>\leqslant</Cmd>), approximate (<Cmd>\lesssim</Cmd>) and negated (
        <Cmd>\nleq</Cmd>) inequalities require <Cmd>amssymb</Cmd>.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Minimal compilable example (math mode vs text mode)</IntroH3>
      <IntroP>
        In plain text outside math mode, raw <Cmd>&lt;</Cmd> and <Cmd>&gt;</Cmd> print upside-down
        punctuation under the default OT1 encoding; wrap them as <Cmd>$&lt;$</Cmd> or use{" "}
        <Cmd>\textless</Cmd> / <Cmd>\textgreater</Cmd>. Test this snippet in the{" "}
        <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Partial orders, supremum &amp; bounds</IntroH3>
      <IntroP>
        Partial orders and preorders use the curly comparison symbols <Cmd>\prec</Cmd>,{" "}
        <Cmd>\succ</Cmd>, <Cmd>\preceq</Cmd> and <Cmd>\succeq</Cmd>, plus{" "}
        <Cmd>\preccurlyeq</Cmd> and <Cmd>\succcurlyeq</Cmd> from amssymb. Inclusion orders are{" "}
        <Cmd>\subseteq</Cmd> and <Cmd>\sqsubseteq</Cmd>. Bounds use the built-in operators{" "}
        <Cmd>\min</Cmd>, <Cmd>\max</Cmd>,{" "}
        <IntroLink href="/symbols/order/infimum">infimum</IntroLink> (<Cmd>\inf</Cmd>) and{" "}
        <IntroLink href="/symbols/order/supremum">supremum</IntroLink> (<Cmd>\sup</Cmd>), which
        place limits underneath in display math (<Cmd>\sup_{"{x \\in S}"} f(x)</Cmd>). See also{" "}
        <IntroLink href="/symbols/relations">relation symbols</IntroLink> and{" "}
        <IntroLink href="/symbols/set-theory">set theory symbols</IntroLink>, or read our guide to{" "}
        <IntroLink href="https://www.useoctree.com/blog/greater-than-less-than-symbols-guide" external>
          greater-than and less-than symbols
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
