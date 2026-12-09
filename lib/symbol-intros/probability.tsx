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
  { latex: "\\Pr(A)", use: "Probability operator (upright Pr)" },
  { latex: "\\mathbb{P}(A)", use: "Probability symbol, blackboard bold", pkg: "amssymb" },
  { latex: "\\mathbb{E}[X]", use: "Expectation operator", pkg: "amssymb" },
  { latex: "\\operatorname{Var}(X)", use: "Variance", pkg: "amsmath" },
  { latex: "\\operatorname{Cov}(X, Y)", use: "Covariance", pkg: "amsmath" },
  { latex: "P(A \\mid B)", use: "Conditional probability" },
  { latex: "X \\sim \\mathcal{N}(\\mu, \\sigma^2)", use: "Distributed as (normal)" },
  { latex: "\\binom{n}{k}", use: "Binomial coefficient", pkg: "amsmath" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\DeclareMathOperator{\\Var}{Var}
\\begin{document}
If $X \\sim \\mathcal{N}(\\mu, \\sigma^2)$, then:
\\[
  \\mathbb{P}(A \\mid B) = \\frac{\\mathbb{P}(A \\cap B)}{\\mathbb{P}(B)}, \\quad
  \\mathbb{E}[X] = \\mu, \\quad
  \\Var(X) = \\sigma^2.
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write the probability symbol in LaTeX?",
    answer:
      "Use the built-in operator \\Pr, as in \\Pr(A), for an upright Pr with operator spacing, or blackboard bold \\mathbb{P}(A) with \\usepackage{amssymb}. For conditional probability write P(A \\mid B); \\mid spaces the bar correctly where a plain | does not.",
  },
  {
    question: "How do I write the expectation operator in LaTeX?",
    answer:
      "Write \\mathbb{E}[X] (amssymb) for a blackboard-bold E, or \\operatorname{E}[X] (amsmath) for an upright E. To reuse it, declare it once in the preamble with \\DeclareMathOperator{\\E}{\\mathbb{E}} and then write \\E[X].",
  },
  {
    question: "How do I write variance in LaTeX?",
    answer:
      "Variance has no built-in command, so write \\operatorname{Var}(X) with amsmath, or declare \\DeclareMathOperator{\\Var}{Var} in the preamble and use \\Var(X). The standard deviation is \\sigma and the variance can also be written \\sigma^2.",
  },
  {
    question: "How do I write the normal distribution symbol in LaTeX?",
    answer:
      "Write X \\sim \\mathcal{N}(\\mu, \\sigma^2) in math mode. \\sim (distributed as), \\mathcal{N} (calligraphic N), \\mu and \\sigma are all built into standard LaTeX with no extra package.",
  },
  {
    question: "How do I write a binomial coefficient in LaTeX?",
    answer:
      "Load \\usepackage{amsmath} and write \\binom{n}{k} (or \\dbinom{n}{k} for display size and \\tbinom{n}{k} for inline text size).",
  },
  {
    question: "How do I write probability 'and', 'or', and independence in LaTeX?",
    answer:
      "Event intersection ('A and B') is A \\cap B and union ('A or B') is A \\cup B, both built in. Statistical independence is written X \\perp\\!\\!\\!\\perp Y (no package) or \\indep via a custom macro.",
  },
];

export default function ProbabilityIntro() {
  return (
    <IntroSection>
      <IntroH2>Most used probability symbols in LaTeX</IntroH2>
      <IntroP>
        The{" "}
        <IntroLink href="/symbols/probability/probability">probability symbol</IntroLink> in LaTeX
        is <Cmd>\Pr</Cmd> (built in) or <Cmd>\mathbb{"{P}"}</Cmd> (<Cmd>amssymb</Cmd>), and the{" "}
        <IntroLink href="/symbols/machine-learning/expectation">expectation operator</IntroLink> is{" "}
        <Cmd>\mathbb{"{E}"}[X]</Cmd>. All commands below go in math mode (<Cmd>$...$</Cmd> or
        display equations); click Copy on any row to grab it.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Minimal compilable example</IntroH3>
      <IntroP>
        Load <Cmd>\usepackage{"{amsmath, amssymb}"}</Cmd> for <Cmd>\mathbb</Cmd>,{" "}
        <Cmd>\operatorname</Cmd>, <Cmd>\DeclareMathOperator</Cmd> and <Cmd>\binom</Cmd>. Paste this
        example into our{" "}
        <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink> to test it live:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Distributions, variance &amp; conditional notation</IntroH3>
      <IntroP>
        Conditional probability uses <Cmd>\mid</Cmd> rather than a plain <Cmd>|</Cmd> so TeX adds
        proper relation spacing: <Cmd>P(A \mid B)</Cmd>. A random variable&rsquo;s distribution uses{" "}
        <Cmd>\sim</Cmd>, such as the{" "}
        <IntroLink href="/symbols/probability/normal-distribution">normal distribution</IntroLink>{" "}
        <Cmd>X \sim \mathcal{"{N}"}(\mu, \sigma^2)</Cmd>, and <Cmd>\propto</Cmd> writes
        proportionality in Bayes&rsquo; rule. For{" "}
        <IntroLink href="/symbols/probability/variance">variance</IntroLink> and covariance, use{" "}
        <Cmd>\operatorname{"{Var}"}(X)</Cmd> and <Cmd>\operatorname{"{Cov}"}(X, Y)</Cmd>, or define
        reusable operators with <Cmd>\DeclareMathOperator</Cmd>.
      </IntroP>
      <IntroP>
        Parameters use Greek letters (<Cmd>\mu</Cmd>, <Cmd>\sigma</Cmd>, <Cmd>\rho</Cmd>,{" "}
        <Cmd>\lambda</Cmd>, <Cmd>\theta</Cmd>), with estimates marked by{" "}
        <Cmd>\hat{"{\\theta}"}</Cmd> and sample means by <Cmd>\bar{"{x}"}</Cmd>. Counting uses the{" "}
        <IntroLink href="/symbols/probability/binomial-coefficient">binomial coefficient</IntroLink>{" "}
        <Cmd>\binom{"{n}{k}"}</Cmd>, chi-squared is <Cmd>\chi^2</Cmd>, and event combinations use{" "}
        <IntroLink href="/symbols/set-theory">set theory symbols</IntroLink> (<Cmd>\cap</Cmd>,{" "}
        <Cmd>\cup</Cmd>, <Cmd>\Omega</Cmd>). See also our guides to{" "}
        <IntroLink href="https://www.useoctree.com/learn/greek-letters-math-symbols" external>
          Greek letters and math symbols
        </IntroLink>{" "}
        and{" "}
        <IntroLink href="https://www.useoctree.com/learn/math-functions" external>
          math functions and operators
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
