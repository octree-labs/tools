import type { FaqJsonLdItem } from "@/lib/json-ld";
import type { QuickRefRow } from "@/lib/symbol-intros/ui";

/**
 * Search-intent enhancements for high-demand symbol pages.
 *
 * `title`, `metaDescription`, and `extraFaq` apply to English (`en`) pages
 * only so translated symbol pages preserve their localized titles,
 * descriptions, and FAQs. `variants` is a copy-ready table of closely related
 * commands and patterns rendered directly below the main command card.
 */
/**
 * An English-only editorial section rendered between the variants table and
 * "Where it is used": a heading plus paragraphs, an optional numbered step
 * list, an optional code block and an optional closing link.
 */
export interface SymbolPageSection {
  heading: string;
  paragraphs?: string[];
  steps?: string[];
  code?: string;
  link?: { href: string; label: string; before?: string; after?: string };
}

export interface SymbolPageEnhancement {
  /** English-only SEO title & H1 matching dominant search wording. */
  title?: string;
  /** English-only meta description answering the query immediately. */
  metaDescription?: string;
  /** Copy-ready table of variants and common patterns (English descriptions). */
  variants?: QuickRefRow[];
  /** English-only sections (how-to steps, package notes) for pages whose query is a task, not a glyph. */
  sections?: SymbolPageSection[];
  /** Additional English FAQs built from real Search Console queries. */
  extraFaq?: FaqJsonLdItem[];
}

export const SYMBOL_PAGE_ENHANCEMENTS: Record<string, SymbolPageEnhancement> = {
  "\\rightarrow": {
    title: "Right Arrow in LaTeX (\\rightarrow, \\to) – Copy & Variants",
    metaDescription:
      "Write a right arrow in LaTeX with \\rightarrow or \\to (→), built in. Copy double (\\Rightarrow), long (\\longrightarrow), and labeled (\\xrightarrow) arrows.",
    variants: [
      { latex: "\\rightarrow", use: "Standard right arrow (→)" },
      { latex: "\\to", use: "Shorthand alias for \\rightarrow (limits, f: A → B)" },
      { latex: "\\longrightarrow", use: "Long right arrow (⟶)" },
      { latex: "\\Rightarrow", use: "Double right arrow / implies (⇒)" },
      { latex: "\\Longrightarrow", use: "Long double right arrow (⟹)" },
      { latex: "\\implies", use: "Implies with wider logic spacing (⟹)", pkg: "amsmath" },
      { latex: "\\mapsto", use: "Maps-to arrow for function rules (x ↦ x²)" },
      { latex: "\\xrightarrow{f}", use: "Labeled arrow that stretches to fit text", pkg: "amsmath" },
      { latex: "\\hookrightarrow", use: "Hook right arrow for injections (↪)" },
      { latex: "\\twoheadrightarrow", use: "Double-headed right arrow for surjections (↠)", pkg: "amssymb" },
      { latex: "\\rightharpoonup", use: "Right harpoon (⇀)" },
      { latex: "\\textrightarrow", preview: "\\rightarrow", use: "Right arrow in text mode (no $ needed)" },
    ],
    extraFaq: [
      {
        question: "What is the difference between \\rightarrow and \\to in LaTeX?",
        answer:
          "None visually: \\to is a built-in shorthand alias for \\rightarrow and prints the exact same → symbol with identical relation spacing. Most authors use \\to in limits (x \\to \\infty) and function signatures (f \\colon A \\to B), and \\rightarrow when pairing with \\leftarrow or \\leftrightarrow.",
      },
      {
        question: "How do I write a double right arrow in LaTeX?",
        answer:
          "Capitalize the first letter: \\Rightarrow produces ⇒ and \\Longrightarrow produces the longer ⟹ (both built in). In mathematical proofs, \\implies from amsmath prints ⟹ with wider spacing around the arrow.",
      },
      {
        question: "How do I put text above a right arrow in LaTeX?",
        answer:
          "Load \\usepackage{amsmath} and write \\xrightarrow{label}. The arrow automatically stretches to fit the label. You can also place text below with the optional bracket argument: \\xrightarrow[below]{above}.",
      },
    ],
  },

  "\\Rightarrow": {
    title: "Double Right Arrow in LaTeX (\\Rightarrow, \\implies) – Copy ⇒",
    metaDescription:
      "Write a double right arrow in LaTeX with \\Rightarrow (⇒) or \\implies (amsmath). Copy \\Leftrightarrow (⇔), \\Longleftrightarrow and stacked arrows.",
    variants: [
      { latex: "\\Rightarrow", use: "Double right arrow / implies (⇒)" },
      { latex: "\\Longrightarrow", use: "Long double right arrow (⟹)" },
      { latex: "\\implies", use: "Implies with extra logic spacing (⟹)", pkg: "amsmath" },
      { latex: "\\Leftarrow", use: "Double left arrow (⇐)" },
      { latex: "\\Leftrightarrow", use: "Double left-right arrow / iff (⇔)" },
      { latex: "\\Longleftrightarrow", use: "Long double left-right arrow (⟺)" },
      { latex: "\\iff", use: "If and only if with extra spacing (⟺)" },
      { latex: "\\rightleftarrows", use: "Two opposing arrows (⇄)", pkg: "amssymb" },
      { latex: "\\rightleftharpoons", use: "Chemical equilibrium harpoons (⇌)" },
      { latex: "\\rightrightarrows", use: "Two parallel right arrows (⇉)", pkg: "amssymb" },
    ],
    extraFaq: [
      {
        question: "What is the difference between \\Rightarrow and \\implies in LaTeX?",
        answer:
          "\\Rightarrow is built into LaTeX and draws a short ⇒ arrow, while \\implies (from amsmath) draws the longer \\Longrightarrow with extra thick horizontal spacing around it. Use \\Rightarrow inside compact formulas and \\implies between full logical statements.",
      },
      {
        question: "How do I write two arrows pointing opposite ways in LaTeX?",
        answer:
          "Use \\rightleftarrows (⇄) from amssymb for two full arrows, or the built-in \\rightleftharpoons (⇌) for chemical equilibrium harpoons. For a single two-headed arrow, use \\leftrightarrow (↔) or \\Leftrightarrow (⇔).",
      },
    ],
  },

  "\\leftrightarrow": {
    title: "Double-Headed Arrow in LaTeX (\\leftrightarrow, \\Leftrightarrow)",
    metaDescription:
      "Write a two-headed arrow in LaTeX with \\leftrightarrow (↔) or \\Leftrightarrow (⇔), built in. Copy \\longleftrightarrow, \\iff, \\overleftrightarrow{AB} and more.",
    variants: [
      { latex: "\\leftrightarrow", use: "Two-headed left-right arrow (↔)" },
      { latex: "\\longleftrightarrow", use: "Long two-headed arrow (⟷)" },
      { latex: "\\Leftrightarrow", use: "Double-line left-right arrow (⇔)" },
      { latex: "\\Longleftrightarrow", use: "Long double left-right arrow (⟺)" },
      { latex: "\\iff", use: "If and only if with wide spacing (⟺)" },
      { latex: "\\overleftrightarrow{AB}", use: "Double-headed arrow over line segment AB", pkg: "amsmath" },
      { latex: "\\rightleftarrows", use: "Opposing right and left arrows (⇄)", pkg: "amssymb" },
      { latex: "\\rightleftharpoons", use: "Equilibrium harpoons (⇌)" },
    ],
    extraFaq: [
      {
        question: "How do I put a double-headed arrow over letters like AB in LaTeX?",
        answer:
          "Load \\usepackage{amsmath} and write \\overleftrightarrow{AB} to place a two-headed arrow spanning the letters (used for lines in geometry). For a ray with a single arrow use \\overrightarrow{AB}.",
      },
    ],
  },

  "\\infty": {
    title: "Infinity Symbol in LaTeX (\\infty) – How to Write ∞",
    metaDescription:
      "Write the infinity symbol in LaTeX with \\infty (∞) in math mode, no package needed. Copy +\\infty, -\\infty, limits (x \\to \\infty) and infinite sums.",
    variants: [
      { latex: "\\infty", use: "Infinity symbol (∞)" },
      { latex: "+\\infty", use: "Positive infinity (+∞)" },
      { latex: "-\\infty", use: "Negative infinity (−∞)" },
      { latex: "\\lim_{x \\to \\infty} f(x)", use: "Limit as x approaches infinity" },
      { latex: "\\sum_{n=1}^{\\infty} a_n", use: "Infinite series / summation" },
      { latex: "\\int_{-\\infty}^{\\infty} f(x)\\,dx", use: "Improper integral over all real numbers" },
      { latex: "[0, \\infty)", use: "Half-open interval to infinity" },
      { latex: "\\aleph_0", use: "Countable infinity (aleph-null, ℵ₀)" },
      { latex: "\\|f\\|_\\infty", use: "Supremum / L-infinity norm" },
    ],
    extraFaq: [
      {
        question: "How do I write positive and negative infinity in LaTeX?",
        answer:
          "Prefix \\infty with a plain + or - inside math mode: $+\\infty$ and $-\\infty$. TeX automatically spaces the sign as a unary operator rather than subtraction.",
      },
      {
        question: "How do I write a limit or summation to infinity in LaTeX?",
        answer:
          "Combine \\infty with \\to in a subscript for limits (\\lim_{x \\to \\infty} f(x)), or put it in the upper bound of a sum or integral (\\sum_{n=1}^{\\infty} a_n and \\int_0^{\\infty} e^{-x}\\,dx). All of these are built into LaTeX.",
      },
    ],
  },

  "\\nabla": {
    title: "Gradient Symbol in LaTeX (\\nabla) – Nabla, Del & Divergence",
    metaDescription:
      "Write the gradient symbol in LaTeX with \\nabla (∇), no package needed. Copy \\nabla f, divergence (\\nabla \\cdot F), curl (\\nabla \\times F) and Laplacian.",
    variants: [
      { latex: "\\nabla", use: "Gradient / nabla / del symbol (∇)" },
      { latex: "\\nabla f", use: "Gradient of a scalar function f" },
      { latex: "\\nabla_\\theta \\mathcal{L}", use: "Gradient with respect to parameters θ (ML)" },
      { latex: "\\nabla \\cdot \\mathbf{F}", use: "Divergence of vector field F" },
      { latex: "\\nabla \\times \\mathbf{F}", use: "Curl of vector field F" },
      { latex: "\\nabla^2 f", use: "Laplacian of f (also written \\Delta f)" },
      { latex: "\\boldsymbol{\\nabla}", use: "Bold nabla / vector del operator", pkg: "amsmath" },
      { latex: "\\frac{\\partial f}{\\partial x}", use: "Partial derivative component" },
    ],
    extraFaq: [
      {
        question: "How do I write the gradient symbol in LaTeX?",
        answer:
          "Use \\nabla in math mode: $\\nabla f$ for the gradient of f, or $\\nabla_x f(x)$ to show which variable you differentiate with respect to. \\nabla is built into standard LaTeX and needs no package.",
      },
      {
        question: "How do I write divergence, curl, and the Laplacian in LaTeX?",
        answer:
          "Combine \\nabla with \\cdot for divergence (\\nabla \\cdot \\mathbf{F}), with \\times for curl (\\nabla \\times \\mathbf{F}), and with a superscript 2 for the Laplacian (\\nabla^2 f or \\Delta f). All are built in.",
      },
    ],
  },

  "\\oplus": {
    title: "XOR in LaTeX (\\oplus, \\veebar) – Exclusive Or & Direct Sum",
    metaDescription:
      "XOR in LaTeX is \\oplus (⊕), built in; \\veebar (⊻) needs amssymb. Copy A \\oplus B, XNOR, the symmetric difference and the direct sum V \\oplus W.",
    variants: [
      { latex: "\\oplus", use: "XOR (exclusive or) / direct sum (⊕)" },
      { latex: "A \\oplus B", use: "Boolean or bitwise XOR expression" },
      { latex: "\\veebar", use: "Logic-style XOR symbol (⊻)", pkg: "amssymb" },
      { latex: "\\overline{A \\oplus B}", use: "XNOR (negated XOR)" },
      { latex: "\\odot", use: "XNOR / circled dot (⊙)" },
      { latex: "A \\mathbin{\\triangle} B", use: "Symmetric difference of sets (XOR of membership)" },
      { latex: "\\bigoplus_{i=1}^{n} V_i", use: "Iterated XOR / big direct sum" },
      { latex: "\\land", use: "Boolean AND (∧)" },
      { latex: "\\lor", use: "Boolean OR (∨)" },
      { latex: "\\lnot", use: "Boolean NOT (¬)" },
    ],
    sections: [
      {
        heading: "\\oplus vs \\veebar vs \\triangle: which XOR symbol to use",
        paragraphs: [
          "\\oplus (⊕) is the XOR symbol most readers recognise. It is built into LaTeX, it is what cryptography, coding theory and computer architecture texts use for bitwise exclusive or (c = m \\oplus k), and it doubles as the direct sum of vector spaces and modules (V = U \\oplus W). If you are not sure which to pick, use \\oplus.",
          "\\veebar (⊻) is the logic-style XOR: a \\vee with a bar underneath, read as \"either p or q but not both\". It needs \\usepackage{amssymb} and is common in formal-logic and discrete-mathematics books that already use \\vee and \\wedge for OR and AND. Do not confuse it with \\barwedge (⊼), which is NAND.",
          "\\triangle (△) is not an XOR operator but the symmetric difference of two sets, A \\triangle B = (A \\setminus B) \\cup (B \\setminus A), which is the set-level counterpart of XOR. Because \\triangle is an ordinary symbol, write A \\mathbin{\\triangle} B (or use \\bigtriangleup, already a binary operator) so it gets operator spacing. Some set-theory texts write the symmetric difference with \\oplus too.",
        ],
      },
    ],
    extraFaq: [
      {
        question: "How do I write the XOR symbol in LaTeX?",
        answer:
          "Use \\oplus in math mode: $A \\oplus B$ renders A ⊕ B and needs no package. If your textbook prefers the underlined-vee style ⊻, load \\usepackage{amssymb} and write \\veebar.",
      },
      {
        question: "What is the difference between \\oplus, \\veebar and \\triangle in LaTeX?",
        answer:
          "\\oplus (⊕, built in) is the general XOR and direct-sum symbol; \\veebar (⊻, amssymb) is the logic-style exclusive or used alongside \\vee and \\wedge; \\triangle (△, built in) denotes the symmetric difference of sets, the set version of XOR, and should be written A \\mathbin{\\triangle} B to get binary-operator spacing.",
      },
      {
        question: "How do I write XNOR in LaTeX?",
        answer:
          "XNOR is written as \\overline{A \\oplus B}, \\odot (circled dot), or the biconditional \\leftrightarrow / \\Leftrightarrow, all of which are built into LaTeX.",
      },
    ],
  },

  "\\otimes": {
    title: "Tensor Product in LaTeX (\\otimes): Kronecker & \\bigotimes",
    metaDescription:
      "The tensor product in LaTeX is \\otimes (⊗), built in. Copy V \\otimes W, the Kronecker product A \\otimes B, \\otimes_R over a ring and \\bigotimes.",
    variants: [
      { latex: "\\otimes", use: "Tensor product / Kronecker product (⊗)" },
      { latex: "V \\otimes W", use: "Tensor product of vector spaces or modules" },
      { latex: "A \\otimes B", use: "Kronecker product of matrices" },
      { latex: "M \\otimes_R N", use: "Tensor product over a ring R" },
      { latex: "\\bigotimes_{i=1}^{n} V_i", use: "Iterated tensor product (big operator)" },
      { latex: "|\\psi\\rangle \\otimes |\\phi\\rangle", use: "Composite quantum state (product state)" },
      { latex: "u \\otimes v", use: "Outer product of two vectors" },
      { latex: "\\boxtimes", use: "Boxed times, external tensor product (⊠)", pkg: "amssymb" },
      { latex: "\\oplus", use: "Direct sum, the additive counterpart (⊕)" },
      { latex: "\\times", use: "Cartesian or cross product, not a tensor product (×)" },
    ],
    extraFaq: [
      {
        question: "How do I write the tensor product symbol in LaTeX?",
        answer:
          "Type \\otimes in math mode: $V \\otimes W$ prints V ⊗ W. It is built into LaTeX, needs no package, and is spaced as a binary operator. For a product over an index set use the large operator \\bigotimes_{i=1}^{n} V_i, which takes limits like \\sum.",
      },
      {
        question: "What is the difference between \\otimes and \\times in LaTeX?",
        answer:
          "\\otimes (⊗) is the tensor or Kronecker product; \\times (×) is the Cartesian product of sets, the cross product of vectors or plain multiplication. Both are built in, but they mean different things, so do not use \\times for a tensor product.",
      },
      {
        question: "How do I write the Kronecker product in LaTeX?",
        answer:
          "The Kronecker product of matrices uses the same symbol as the tensor product: A \\otimes B. Write the matrices with amsmath's bmatrix or pmatrix environments and put \\otimes between them.",
      },
    ],
  },

  "\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}": {
    title: "Matrix in LaTeX: bmatrix, pmatrix, vmatrix (with examples)",
    metaDescription:
      "Write a matrix in LaTeX with amsmath: bmatrix, pmatrix, vmatrix, Bmatrix, Vmatrix or matrix. Copy all six environments, a column vector and how-to steps.",
    variants: [
      { latex: "\\begin{matrix} a & b \\\\ c & d \\end{matrix}", use: "No delimiters (add your own with \\left \\right)", pkg: "amsmath" },
      { latex: "\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}", use: "Round parentheses ( )", pkg: "amsmath" },
      { latex: "\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}", use: "Square brackets [ ]", pkg: "amsmath" },
      { latex: "\\begin{Bmatrix} a & b \\\\ c & d \\end{Bmatrix}", use: "Curly braces { }", pkg: "amsmath" },
      { latex: "\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix}", use: "Single vertical bars | |, used for determinants", pkg: "amsmath" },
      { latex: "\\begin{Vmatrix} a & b \\\\ c & d \\end{Vmatrix}", use: "Double vertical bars ‖ ‖, used for norms", pkg: "amsmath" },
      { latex: "\\begin{bmatrix} x \\\\ y \\\\ z \\end{bmatrix}", use: "Column vector: one entry per row", pkg: "amsmath" },
      { latex: "\\begin{bmatrix} a_{11} & \\cdots & a_{1n} \\\\ \\vdots & \\ddots & \\vdots \\\\ a_{m1} & \\cdots & a_{mn} \\end{bmatrix}", use: "General m × n matrix with dots", pkg: "amsmath" },
      { latex: "\\bigl[\\begin{smallmatrix} a & b \\\\ c & d \\end{smallmatrix}\\bigr]", use: "Small inline matrix that does not stretch the line", pkg: "amsmath" },
    ],
    sections: [
      {
        heading: "How to write a matrix in LaTeX",
        paragraphs: [
          "All six matrix environments come from the amsmath package, so the first line of the preamble is \\usepackage{amsmath}. Without it, \\begin{bmatrix} fails with \"Environment bmatrix undefined\".",
        ],
        steps: [
          "Add \\usepackage{amsmath} to the preamble.",
          "Open math mode: $...$ inline, or \\[ ... \\] for a displayed matrix.",
          "Start the environment that gives the delimiters you want: pmatrix for ( ), bmatrix for [ ], Bmatrix for { }, vmatrix for | | (determinant), Vmatrix for ‖ ‖, or matrix for none.",
          "Type the entries row by row: separate columns with & and end each row with \\\\ (no \\\\ after the last row).",
          "Close the environment with the matching \\end{...}. The brackets size themselves to the content, so \\left[ and \\right] are not needed.",
        ],
        code: "\\usepackage{amsmath}\n...\n\\[\nA = \\begin{bmatrix} 1 & 2 \\\\ 3 & 4 \\end{bmatrix}, \\qquad\n\\det A = \\begin{vmatrix} 1 & 2 \\\\ 3 & 4 \\end{vmatrix} = -2\n\\]",
        link: {
          before: "Matrices with more than 10 columns, dots, augmented matrices and the array environment are covered in the full guide to ",
          href: "https://www.useoctree.com/learn/matrices",
          label: "matrices in LaTeX",
          after: ".",
        },
      },
    ],
    extraFaq: [
      {
        question: "What is the difference between matrix, pmatrix and bmatrix in LaTeX?",
        answer:
          "They typeset the same grid with different delimiters: matrix has none, pmatrix adds parentheses, bmatrix square brackets, Bmatrix curly braces, vmatrix single vertical bars (a determinant) and Vmatrix double bars (a norm). All six are amsmath environments and take & between columns and \\\\ between rows.",
      },
      {
        question: "Do I need a package to write a matrix in LaTeX?",
        answer:
          "Yes: load amsmath with \\usepackage{amsmath}. Plain LaTeX only has the array environment, which needs a column specification such as {cc} and \\left[ \\right] for the brackets. amsmath's matrix environments size the delimiters automatically and are what Overleaf and most templates use.",
      },
      {
        question: "How do I write a matrix with more than 10 columns?",
        answer:
          "amsmath limits matrix environments to 10 columns by default. Raise the limit with \\setcounter{MaxMatrixCols}{20} in the preamble, or use the array environment, which has no such limit but needs an explicit column specification.",
      },
      {
        question: "How do I write a matrix inline in LaTeX?",
        answer:
          "Use smallmatrix inside manually sized delimiters: $\\bigl[\\begin{smallmatrix} a & b \\\\ c & d \\end{smallmatrix}\\bigr]$. It keeps the line height normal, where a full bmatrix would push the lines apart.",
      },
    ],
  },

  "\\beth": {
    title: "Beth Number Symbol in LaTeX (\\beth) – ℶ₀, ℶ₁ & Cardinals",
    metaDescription:
      "Write the beth symbol ℶ in LaTeX with \\beth (requires amssymb). Copy \\beth_0, \\beth_1 = 2^{\\aleph_0}, \\aleph, \\gimel and \\daleth with set-theory examples.",
    variants: [
      { latex: "\\beth", use: "Beth symbol (ℶ)", pkg: "amssymb" },
      { latex: "\\beth_0", use: "Beth-null (ℶ₀ = ℵ₀)", pkg: "amssymb" },
      { latex: "\\beth_1", use: "Beth-one (ℶ₁ = 2^{ℵ₀} = |ℝ|)", pkg: "amssymb" },
      { latex: "\\beth_{\\alpha+1} = 2^{\\beth_\\alpha}", use: "Successor beth cardinal", pkg: "amssymb" },
      { latex: "\\aleph_0", use: "Aleph-null (countable infinity, ℵ₀)" },
      { latex: "\\aleph_1", use: "Aleph-one (first uncountable cardinal, ℵ₁)" },
      { latex: "\\gimel", use: "Hebrew letter gimel (ℷ)", pkg: "amssymb" },
      { latex: "\\daleth", use: "Hebrew letter daleth (ℸ)", pkg: "amssymb" },
    ],
    extraFaq: [
      {
        question: "What is a beth number and how do I type it in LaTeX?",
        answer:
          "Beth numbers (ℶ₀, ℶ₁, ℶ₂, ...) are infinite cardinals formed by iterated power sets starting from ℶ₀ = ℵ₀, with ℶ_{α+1} = 2^{ℶ_α}. In LaTeX load \\usepackage{amssymb} and write \\beth_0, \\beth_1, or \\beth_\\alpha in math mode.",
      },
      {
        question: "What is the difference between \\beth and \\aleph in LaTeX?",
        answer:
          "\\aleph (ℵ) is built into standard LaTeX and indexes all infinite cardinals in order, while \\beth (ℶ) requires \\usepackage{amssymb} and indexes repeated power-set cardinalities. Under the Generalized Continuum Hypothesis, \\aleph_\\alpha = \\beth_\\alpha.",
      },
    ],
  },

  "\\phi": {
    title: "Phi Symbol in LaTeX (\\phi, \\varphi, \\Phi) – Copy ϕ, φ, Φ",
    metaDescription:
      "Write phi in LaTeX: \\phi (ϕ), \\varphi (φ, curly) and uppercase \\Phi (Φ), all built in. Copy commands, Unicode, golden ratio and Euler's totient examples.",
    variants: [
      { latex: "\\phi", use: "Lowercase straight/stroked phi (ϕ)" },
      { latex: "\\varphi", use: "Lowercase open/curly phi (φ, common in math)" },
      { latex: "\\Phi", use: "Uppercase Phi (Φ, normal CDF, flux)" },
      { latex: "\\varPhi", use: "Slanted uppercase Phi (𝛷)", pkg: "amsmath" },
      { latex: "\\varphi(n)", use: "Euler's totient function" },
      { latex: "\\phi = \\frac{1+\\sqrt{5}}{2}", use: "Golden ratio" },
      { latex: "\\emptyset", use: "Empty set (∅, distinct from phi)" },
      { latex: "\\varnothing", use: "Slashed-circle empty set (∅, distinct from phi)", pkg: "amssymb" },
    ],
    extraFaq: [
      {
        question: "What is the difference between \\phi and \\varphi in LaTeX?",
        answer:
          "\\phi prints the stroked, closed form (ϕ), while \\varphi prints the open, loopy form (φ). Both are built into LaTeX. Many mathematics papers prefer \\varphi because it is easier to distinguish from the empty-set symbol \\emptyset.",
      },
      {
        question: "How do I write uppercase Phi (Φ) in LaTeX?",
        answer:
          "Capitalize the command: \\Phi produces upright uppercase Φ (built in). For a slanted uppercase Phi, load \\usepackage{amsmath} and use \\varPhi.",
      },
    ],
  },

  "\\mathbb{P}": {
    title: "Probability Symbol in LaTeX (\\mathbb{P}, \\Pr) – Copy ℙ",
    metaDescription:
      "Write the probability symbol in LaTeX with \\mathbb{P} (amssymb) or built-in \\Pr. Copy P(A \\mid B), expectation \\mathbb{E}[X], Var(X) and normal notation.",
    variants: [
      { latex: "\\mathbb{P}(A)", use: "Blackboard-bold probability measure", pkg: "amssymb" },
      { latex: "\\Pr(A)", use: "Upright Pr operator (built in)" },
      { latex: "P(A \\mid B)", use: "Conditional probability" },
      { latex: "\\mathbb{E}[X]", use: "Expected value / expectation", pkg: "amssymb" },
      { latex: "\\operatorname{Var}(X)", use: "Variance operator", pkg: "amsmath" },
      { latex: "X \\sim \\mathcal{N}(\\mu, \\sigma^2)", use: "Normal distribution notation" },
      { latex: "\\binom{n}{k}", use: "Binomial coefficient", pkg: "amsmath" },
      { latex: "X \\perp\\!\\!\\!\\perp Y", use: "Statistical independence" },
    ],
    extraFaq: [
      {
        question: "Should I use \\mathbb{P}, \\Pr, or plain P for probability in LaTeX?",
        answer:
          "Measure-theoretic probability and statistics papers usually write \\mathbb{P}(A) (requires \\usepackage{amssymb}) to distinguish probability from a matrix or point P. Built-in \\Pr(A) gives an upright Pr with operator spacing, and plain P(A) is fine in introductory work.",
      },
      {
        question: "How do I write conditional probability P(A | B) in LaTeX?",
        answer:
          "Use \\mid instead of a plain vertical bar: \\mathbb{P}(A \\mid B) or P(A \\mid B). The \\mid command adds proper relation spacing around the bar.",
      },
    ],
  },

  "\\leq": {
    title: "Less Than or Equal To in LaTeX (\\leq, \\le, \\leqslant) – Copy ≤",
    metaDescription:
      "Write less than or equal to in LaTeX with \\leq or \\le (≤), built into LaTeX. Copy \\leq, slanted \\leqslant (amssymb), \\geq, \\ll, \\prec and negated \\nleq.",
    variants: [
      { latex: "\\leq", use: "Less than or equal to (≤)" },
      { latex: "\\le", use: "Shorthand alias for \\leq (≤)" },
      { latex: "\\leqslant", use: "Slanted less than or equal to (⩽)", pkg: "amssymb" },
      { latex: "\\geq", use: "Greater than or equal to (≥, alias \\ge)" },
      { latex: "\\geqslant", use: "Slanted greater than or equal to (⩾)", pkg: "amssymb" },
      { latex: "<", use: "Strictly less than (math mode)" },
      { latex: "\\ll", use: "Much less than (≪)" },
      { latex: "\\lesssim", use: "Less than or approximately (≲)", pkg: "amssymb" },
      { latex: "\\nleq", use: "Not less than or equal to (≰)", pkg: "amssymb" },
      { latex: "\\prec", use: "Precedes / curly less than (≺)" },
    ],
    extraFaq: [
      {
        question: "What is the difference between \\leq, \\le, and \\leqslant in LaTeX?",
        answer:
          "\\leq and \\le are identical aliases that print ≤ with a horizontal bar underneath (built in). \\leqslant requires \\usepackage{amssymb} and prints ⩽ with a slanted bar parallel to the < stroke, which is standard in European texts.",
      },
    ],
  },
};
