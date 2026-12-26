import type { FaqJsonLdItem } from "@/lib/json-ld";
import {
  Cmd,
  IntroFaq,
  IntroH2,
  IntroH3,
  IntroLink,
  IntroP,
  IntroSection,
  Pre,
  QuickRefTable,
  type QuickRefRow,
} from "./ui";

export const quickRef: QuickRefRow[] = [
  { latex: "\\oplus", use: "Circle plus: XOR (exclusive or), direct sum" },
  { latex: "\\otimes", use: "Circle times: tensor product, Kronecker product" },
  { latex: "\\odot", use: "Circle dot: Hadamard product" },
  { latex: "\\ominus", use: "Circle minus" },
  { latex: "\\oslash", use: "Circle slash" },
  { latex: "\\times", use: "Cross product, multiplication" },
  { latex: "\\cdot", use: "Centered dot" },
  { latex: "\\ast", use: "Asterisk operator, convolution" },
  { latex: "\\circ", use: "Composition" },
  { latex: "\\star", use: "Star operator" },
  { latex: "\\bigoplus_{i=1}^{n} V_i", use: "Direct sum over an index" },
  { latex: "\\bigotimes_{i=1}^{n} V_i", use: "Tensor product over an index" },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I write circle plus in LaTeX?",
    answer:
      "Use \\oplus for ⊕, the circle plus used for direct sums and XOR. It is a built-in binary operator: $A \\oplus B$. For a direct sum over many terms, use the big operator \\bigoplus_{i=1}^{n} V_i.",
  },
  {
    question: "How do I write the odot (circle dot) operator in LaTeX?",
    answer:
      "\\odot prints ⊙ and is used for the Hadamard (element-wise) product, $A \\odot B$. The large version is \\bigodot. Both are built in.",
  },
  {
    question: "How do I write XOR in LaTeX?",
    answer:
      "XOR in LaTeX is \\oplus (⊕), built in: $A \\oplus B$. Logic texts sometimes use \\veebar (⊻) from amssymb instead, and the symmetric difference of sets, the set version of XOR, is A \\mathbin{\\triangle} B. XNOR is \\odot or \\overline{A \\oplus B}.",
  },
  {
    question: "How do I write the tensor product in LaTeX?",
    answer:
      "The tensor product symbol is \\otimes (⊗), built in: $V \\otimes W$. The same command gives the Kronecker product of matrices, A \\otimes B. For a product over an index set use the big operator \\bigotimes_{i=1}^{n} V_i. Do not use \\times, which is the Cartesian or cross product.",
  },
  {
    question: "How do I define a new operator in LaTeX?",
    answer:
      "Load amsmath and write \\DeclareMathOperator{\\Tr}{Tr} in the preamble; \\Tr(A) then prints an upright Tr with operator spacing. Use \\DeclareMathOperator* when limits should go underneath, as for \\argmax. For a one-off, \\operatorname{Tr} does the same inline.",
  },
];

export default function OperatorsIntro() {
  return (
    <IntroSection>
      <IntroH2>LaTeX math operators: XOR, tensor product, circle plus and big operators</IntroH2>
      <IntroP>
        LaTeX math operators fall into two groups. Binary operators sit between two terms with medium
        spacing: <Cmd>{"\\times"}</Cmd>, <Cmd>{"\\cdot"}</Cmd>, <Cmd>{"\\ast"}</Cmd>, <Cmd>{"\\circ"}</Cmd>,
        and the circled family <Cmd>{"\\oplus"}</Cmd> (circle plus, ⊕), <Cmd>{"\\otimes"}</Cmd> (⊗), <Cmd>{"\\odot"}</Cmd> (⊙)
        and <Cmd>{"\\ominus"}</Cmd>. Big operators take limits and grow in display math: <Cmd>{"\\sum"}</Cmd>, <Cmd>{"\\prod"}</Cmd>, <Cmd>{"\\bigoplus"}</Cmd>, <Cmd>{"\\bigotimes"}</Cmd> and <Cmd>{"\\bigcup"}</Cmd>.
        All of these are built in. Named operators like <Cmd>{"\\max"}</Cmd>, <Cmd>{"\\sin"}</Cmd> and <Cmd>{"\\det"}</Cmd> are
        predefined, and you can declare your own with <Cmd>{"\\DeclareMathOperator"}</Cmd> from
        amsmath. The table lists the LaTeX operators people use most; the full list follows below.
      </IntroP>
      <IntroP>
        Two of these operators are searched for by meaning rather than by name.{" "}
        <IntroLink href="/symbols/operators/direct-sum">XOR in LaTeX</IntroLink> is{" "}
        <Cmd>{"\\oplus"}</Cmd> (⊕), with <Cmd>{"\\veebar"}</Cmd> (⊻, amssymb) as the logic-style
        alternative, and the same ⊕ is the direct sum of vector spaces. The{" "}
        <IntroLink href="/symbols/operators/tensor-product">tensor product in LaTeX</IntroLink> is{" "}
        <Cmd>{"\\otimes"}</Cmd> (⊗), which also writes the Kronecker product of matrices,{" "}
        <Cmd>{"A \\otimes B"}</Cmd>, and composite quantum states. Each page explains the
        variants and shows a compilable example.
      </IntroP>

      <IntroH3>Quick reference: binary and big operators</IntroH3>
      <QuickRefTable rows={quickRef} />

      <IntroH3>\DeclareMathOperator: defining your own math operators</IntroH3>
      <IntroP>
        To add a named operator such as a trace or argmax, declare it once in the preamble with
        amsmath&apos;s <Cmd>{"\\DeclareMathOperator"}</Cmd>. The new command prints its name
        upright, like <Cmd>{"\\sin"}</Cmd> or <Cmd>{"\\det"}</Cmd>, and gets the thin operator
        spacing before its argument. The starred form puts limits underneath in display math:
      </IntroP>
      <Pre>{"\\usepackage{amsmath}\n\\DeclareMathOperator{\\Tr}{Tr}\n\\DeclareMathOperator*{\\argmax}{arg\\,max}"}</Pre>
      <IntroP>
        <Cmd>{"\\DeclareMathOperator"}</Cmd> only works in the preamble. Inside the document, or
        for a name you use once, write <Cmd>{"\\operatorname{Tr}"}</Cmd> or{" "}
        <Cmd>{"\\operatorname*{arg\\,max}"}</Cmd> instead; it produces the same output without
        defining a command. Plain <Cmd>{"\\mathrm{Tr}"}</Cmd> gives upright letters but not the
        operator spacing, so <Cmd>{"\\mathrm{Tr} A"}</Cmd> sets Tr and A too close together.
      </IntroP>

      <IntroH3>Frequently asked questions about LaTeX operators</IntroH3>
      <IntroFaq items={faq} />
    </IntroSection>
  );
}
