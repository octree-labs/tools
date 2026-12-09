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
  { latex: "\\mathbb{C}", use: "Set of complex numbers", pkg: "amssymb" },
  { latex: "z = a + bi", use: "Rectangular form" },
  { latex: "\\bar{z}", use: "Complex conjugate (one letter)" },
  { latex: "\\overline{z + w}", use: "Conjugate of an expression" },
  { latex: "z^*", use: "Conjugate, physics notation" },
  { latex: "\\Re(z)", use: "Real part, Fraktur ℜ" },
  { latex: "\\Im(z)", use: "Imaginary part, Fraktur ℑ" },
  { latex: "\\operatorname{Re}(z)", use: "Real part, upright (also Im)", pkg: "amsmath" },
  { latex: "|z|", use: "Modulus (absolute value)" },
  { latex: "\\arg z", use: "Argument" },
  { latex: "re^{i\\theta}", use: "Polar form" },
  { latex: "\\mathrm{i}", use: "Upright imaginary unit" },
];

const minimalExample = `\\documentclass{article}
\\usepackage{amsmath, amssymb}
\\begin{document}
For $z = a + bi \\in \\mathbb{C}$:
\\[
  \\bar{z} = a - bi, \\quad
  \\operatorname{Re}(z) = a, \\quad
  \\operatorname{Im}(z) = b, \\quad
  \\lvert z \\rvert = \\sqrt{a^2 + b^2}, \\quad
  z = r e^{i\\theta}
\\]
\\end{document}`;

const faq: FaqJsonLdItem[] = [
  {
    question: "What is the symbol for complex numbers?",
    answer:
      "The set of complex numbers is the blackboard bold C, ℂ. In LaTeX write \\mathbb{C} with \\usepackage{amssymb} (or amsfonts), as in z \\in \\mathbb{C}. The real numbers are \\mathbb{R} in the same style.",
  },
  {
    question: "How do I write the complex conjugate in LaTeX?",
    answer:
      "Use \\bar{z} for a single letter and \\overline{z + w} for a longer expression, since \\overline stretches over its whole argument. Physicists and engineers often write z^* instead, and the conjugate transpose of a matrix is A^\\dagger or A^*.",
  },
  {
    question: "How do I write the real and imaginary parts in LaTeX?",
    answer:
      "The built-in \\Re and \\Im print the Fraktur letters ℜ and ℑ. For the upright Re and Im that most modern texts use, write \\operatorname{Re}(z) and \\operatorname{Im}(z) with amsmath, or redefine the originals once with \\renewcommand{\\Re}{\\operatorname{Re}}.",
  },
  {
    question: "How do I write the imaginary unit i and complex modulus in LaTeX?",
    answer:
      "Type i in math mode ($a + bi$), or \\mathrm{i} if you follow ISO/physics convention for an upright imaginary unit (engineers often use j). For the modulus, write |z| or \\lvert z \\rvert with amsmath for cleaner delimiter spacing.",
  },
];

export default function ComplexIntro() {
  return (
    <IntroSection>
      <IntroH2>Complex number symbol and conjugate in LaTeX</IntroH2>
      <IntroP>
        The{" "}
        <IntroLink href="/symbols/set-theory/complex-numbers">
          symbol for complex numbers
        </IntroLink>{" "}
        is blackboard-bold &#8450; (<Cmd>\mathbb{"{C}"}</Cmd>, needs <Cmd>amssymb</Cmd>). The
        complex conjugate is <Cmd>\bar{"{z}"}</Cmd> for one letter,{" "}
        <Cmd>\overline{"{z + w}"}</Cmd> for an expression, or <Cmd>z^*</Cmd> in physics. All
        commands below go in math mode; click Copy on any row to use it.
      </IntroP>
      <QuickRefTable rows={quickRef} />

      <IntroH3>Minimal compilable example</IntroH3>
      <IntroP>
        Load <Cmd>\usepackage{"{amsmath, amssymb}"}</Cmd> for <Cmd>\mathbb</Cmd>,{" "}
        <Cmd>\operatorname</Cmd> and <Cmd>\lvert</Cmd>. Test this example live in the{" "}
        <IntroLink href="/tools/latex-preview">online LaTeX preview</IntroLink>:
      </IntroP>
      <CompilableExample code={minimalExample} />

      <IntroH3>Imaginary unit, polar form and modulus</IntroH3>
      <IntroP>
        The imaginary unit is <Cmd>i</Cmd> (or upright <Cmd>\mathrm{"{i}"}</Cmd>; engineers use{" "}
        <Cmd>j</Cmd>). Polar form uses{" "}
        <IntroLink href="/symbols/complex/complex-exponential">complex exponential</IntroLink>{" "}
        notation <Cmd>z = r e^{"{i\\theta}"}</Cmd> and{" "}
        <IntroLink href="/symbols/complex/euler-s-formula">Euler&rsquo;s formula</IntroLink>{" "}
        <Cmd>e^{"{i\\theta}"} = \cos\theta + i\sin\theta</Cmd>. Real and{" "}
        <IntroLink href="/symbols/complex/imaginary-part">imaginary parts</IntroLink> are{" "}
        <Cmd>\Re</Cmd>/<Cmd>\Im</Cmd> or upright <Cmd>\operatorname{"{Re}"}</Cmd>/
        <Cmd>\operatorname{"{Im}"}</Cmd>, the modulus is <Cmd>\lvert z \rvert</Cmd> (see also{" "}
        <IntroLink href="/symbols/number-theory">modulus &amp; number theory symbols</IntroLink>),
        and quaternions use <Cmd>\mathbb{"{H}"}</Cmd>. For angles and arguments see our guide to{" "}
        <IntroLink href="https://www.useoctree.com/learn/greek-letters-math-symbols" external>
          Greek letters and math symbols
        </IntroLink>
        .
      </IntroP>

      <IntroH3>Frequently asked questions</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
