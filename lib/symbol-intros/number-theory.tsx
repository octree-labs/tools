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
  { latex: "a \\bmod n", use: "Modulo as a binary operation" },
  { latex: "a \\equiv b \\pmod{n}", use: "Congruence with (mod n)" },
  { latex: "a \\equiv b \\mod{n}", use: "Congruence without parentheses", pkg: "amsmath" },
  { latex: "\\lvert z \\rvert", use: "Modulus / absolute value", pkg: "amsmath" },
  { latex: "a \\mid b", use: "a divides b" },
  { latex: "a \\nmid b", use: "a does not divide b", pkg: "amssymb" },
  { latex: "\\gcd(a, b)", use: "Greatest common divisor" },
  { latex: "\\operatorname{lcm}(a, b)", use: "Least common multiple", pkg: "amsmath" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\begin{document}
In math mode: $a \\bmod n$, $\\lfloor x \\rfloor$, and $\\lceil x \\rceil$.
\\[
  a \\equiv b \\pmod{n}, \\quad a \\mid b, \\quad a \\nmid c, \\quad
  \\gcd(a,b) \\cdot \\operatorname{lcm}(a,b) = \\lvert ab \\rvert
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write mod (modulo) in LaTeX?",
    answer:
      "Use \\bmod for the binary operation, as in a \\bmod n, and \\pmod{n} after a congruence: a \\equiv b \\pmod{n} adds the parentheses and spacing for you. amsmath also provides \\mod{n} (no parentheses) and \\pod{n} (parentheses without the word mod).",
  },
  {
    question: "How do I write the modulus (absolute value) in LaTeX?",
    answer:
      "Write \\lvert z \\rvert with amsmath, or \\left| z \\right| when the bars should grow with tall content. For frequent use, mathtools lets you declare \\DeclarePairedDelimiter{\\abs}{\\lvert}{\\rvert} and then write \\abs{z}.",
  },
  {
    question: "How do I write floor and ceiling functions in LaTeX?",
    answer:
      "Floor is \\lfloor x \\rfloor (⌊x⌋) and ceiling is \\lceil x \\rceil (⌈x⌉), both built into standard LaTeX math mode. For tall fractions add \\left and \\right: \\left\\lfloor \\frac{n}{2} \\right\\rfloor.",
  },
  {
    question: "How do I write \u201cdivides\u201d in LaTeX?",
    answer:
      "Use \\mid, as in a \\mid b, which LaTeX spaces as a relation; a plain | is too tight. The negation \\nmid (a does not divide b) needs \\usepackage{amssymb}.",
  },
  {
    question: "How do I write gcd, lcm, and congruent (≡) in LaTeX?",
    answer:
      "\\gcd(a, b) and the congruence sign \\equiv (≡) are built into LaTeX. Least common multiple has no built-in command, so load amsmath and write \\operatorname{lcm}(a, b) or declare \\DeclareMathOperator{\\lcm}{lcm} once in your preamble.",
  },
];

export default function NumberTheoryIntro() {
  return (
    <IntroSection>
      <IntroH2>Most used mod, modulo &amp; number theory symbols in LaTeX</IntroH2>
      <IntroP>
        For <IntroLink href="/symbols/computer-science/modulo">modulo in LaTeX</IntroLink>, use{" "}
        <Cmd>\bmod</Cmd> for an inline remainder (<Cmd>a \bmod n</Cmd>), <Cmd>\pmod{"{n}"}</Cmd>{" "}
        after a congruence (<Cmd>a \equiv b \pmod{"{n}"}</Cmd>), and <Cmd>\lvert z \rvert</Cmd> for
        modulus / absolute value. Click Copy on any command below; all go in math mode.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Minimal compilable example</IntroH3>
      <IntroP>
        Load <Cmd>\usepackage{"{amsmath, amssymb}"}</Cmd> for <Cmd>\mod</Cmd>, <Cmd>\lvert</Cmd>,{" "}
        <Cmd>\operatorname</Cmd>, <Cmd>\nmid</Cmd> and blackboard-bold number sets. Test it live in
        our <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Divisibility, floor/ceiling &amp; arithmetic functions</IntroH3>
      <IntroP>
        Use <Cmd>a \mid b</Cmd> for divisibility (spaced as a relation, unlike a bare <Cmd>|</Cmd>)
        and <Cmd>\nmid</Cmd> (<Cmd>amssymb</Cmd>) for does-not-divide. Floor and ceiling are built
        in as <Cmd>\lfloor x \rfloor</Cmd> and <Cmd>\lceil x \rceil</Cmd> (see{" "}
        <IntroLink href="/symbols/brackets">brackets &amp; delimiters</IntroLink> for auto-sizing
        pairs). Greatest common divisor is built in as <Cmd>\gcd(a, b)</Cmd>, while least common
        multiple uses <Cmd>\operatorname{"{lcm}"}(a, b)</Cmd>.
      </IntroP>
      <IntroP>
        Arithmetic functions include{" "}
        <IntroLink href="/symbols/number-theory/euler-phi">Euler&rsquo;s totient</IntroLink>{" "}
        <Cmd>\varphi(n)</Cmd> (see also <IntroLink href="/symbols/greek/phi">phi in LaTeX</IntroLink>
        ), the M&ouml;bius function <Cmd>\mu(n)</Cmd>, the divisor function <Cmd>\sigma(n)</Cmd>,{" "}
        <IntroLink href="/symbols/number-theory/prime-notation">prime-counting</IntroLink>{" "}
        <Cmd>\pi(x)</Cmd>, and the Legendre symbol{" "}
        <Cmd>\left(\frac{"{a}{p}"}\right)</Cmd>. Number sets <Cmd>\mathbb{"{N}"}</Cmd>,{" "}
        <Cmd>\mathbb{"{Z}"}</Cmd>, <Cmd>\mathbb{"{Q}"}</Cmd> and{" "}
        <Cmd>\mathbb{"{Z}"}/n\mathbb{"{Z}"}</Cmd> need <Cmd>amssymb</Cmd>; read more in our guide
        to the{" "}
        <IntroLink href="https://www.useoctree.com/blog/real-numbers-symbol-blackboard-bold" external>
          real numbers symbol
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
