import type { ReactNode } from "react";
import { GuideLink } from "@/lib/template-guides/ui";
import type { GuideFaqItem } from "@/lib/template-guides/ui";
import { templates, type Template, type TemplateCategory } from "@/lib/templates";

/**
 * Indexable landing page per template category, served at
 * /templates/<slug> alongside the template pages (the [slug] route checks
 * for a category slug first). English copy renders in every locale, like the
 * template guides. A category slug must never equal a template slug
 * (tests/template-categories.test.ts).
 */
export interface TemplateCategoryPage {
  category: TemplateCategory;
  slug: string;
  /** <title>, kept at or under 60 characters. */
  title: string;
  /** Meta description, kept at or under 155 characters. */
  description: string;
  h1: string;
  /** Two or three opening paragraphs; a function so the module has no JSX at import time. */
  intro: () => ReactNode[];
  faq: GuideFaqItem[];
}

export const TEMPLATE_CATEGORY_PAGES: TemplateCategoryPage[] = [
  {
    category: "Resume & CV",
    slug: "resume-cv",
    title: "LaTeX Resume & CV Templates (Overleaf-Compatible) | Free",
    description:
      "Free LaTeX resume and CV templates: one-page resume, Jake's resume, Harvard, ATS-friendly and academic CV. All compile unchanged in Overleaf.",
    h1: "LaTeX Resume & CV Templates",
    intro: () => [
      <>
        Every LaTeX resume template and LaTeX CV template on this page is free, compiles with
        pdfLaTeX and comes with a PDF preview. Pick the{" "}
        <GuideLink href="/templates/resume">one-page resume</GuideLink> for industry jobs,{" "}
        <GuideLink href="/templates/jakes-resume">Jake&apos;s resume</GuideLink> or the{" "}
        <GuideLink href="/templates/harvard-resume">Harvard resume</GuideLink> for the
        familiar single-column bullet layout, the{" "}
        <GuideLink href="/templates/ats-resume">ATS-friendly resume</GuideLink> when a job
        portal will parse the PDF, and the{" "}
        <GuideLink href="/templates/academic-cv">academic CV template</GuideLink> for a
        multi-page CV with publications, teaching and grants.
      </>,
      <>
        They also work as Overleaf resume templates: the resume, academic CV and cover
        letter use only standard packages (<code>geometry</code>, <code>enumitem</code>,{" "}
        <code>hyperref</code>), and the others use packages that ship with TeX Live, so you
        can paste the source into a blank Overleaf project, open it in Octree or compile it
        locally with TeX Live or MiKTeX and it builds unchanged. A matching{" "}
        <GuideLink href="/templates/cover-letter">cover letter</GuideLink>,{" "}
        <GuideLink href="/templates/motivation-letter">motivation letter</GuideLink> and{" "}
        <GuideLink href="/templates/statement-of-purpose">statement of purpose</GuideLink>{" "}
        complete an application.
      </>,
      <>
        Each template page has the full LaTeX source, a live PDF preview and an{" "}
        <em>Open as Template</em> button that loads it in the Octree editor, where you can
        swap in your own details and download the PDF.
      </>,
    ],
    faq: [
      {
        question: "Which LaTeX resume template should I use?",
        answer:
          "For most job applications use the one-page Resume or Jake's Resume: single column, standard section headings and no graphics, which both recruiters and applicant tracking systems read well. Use the Academic CV when you need several pages for publications, teaching and funding, and the ATS-Friendly Resume when you know the PDF will be parsed by software first.",
      },
      {
        question: "Do these resume templates work in Overleaf?",
        answer:
          "Yes. Every template here compiles with pdfLaTeX, which is the Overleaf default, and uses packages included in TeX Live. Create a blank Overleaf project, replace main.tex with the template source and click Recompile. Jake's Resume ships commented-out font packages; leave them commented unless you want those fonts.",
      },
      {
        question: "What is the difference between a LaTeX resume and a LaTeX CV?",
        answer:
          "A resume is a one- or two-page summary tailored to one job. A CV (curriculum vitae) is a complete record of your academic career, with publications, talks, teaching, grants and service, and grows over time. In LaTeX the two differ mainly in length and section list; the Academic CV template has the extra sections, and the resume templates are built to stay on one page.",
      },
      {
        question: "Are the templates free to download?",
        answer:
          "Yes. View the source on any template page and copy it, download the compiled PDF with View PDF, or open the template in Octree. No account is needed to copy or download.",
      },
    ],
  },
  {
    category: "Academic",
    slug: "academic",
    title: "Academic LaTeX Templates: Papers, Thesis & Conferences",
    description:
      "Free academic LaTeX templates: research paper, thesis, dissertation, journal article, APA and MLA papers, and NeurIPS, ICML, ICLR and CVPR drafts.",
    h1: "Academic LaTeX Templates",
    intro: () => [
      <>
        Academic LaTeX templates for every stage of research writing: an IEEE-style{" "}
        <GuideLink href="/templates/research-paper">research paper</GuideLink>, a
        multi-chapter <GuideLink href="/templates/thesis">thesis</GuideLink> and{" "}
        <GuideLink href="/templates/dissertation">dissertation</GuideLink>, a{" "}
        <GuideLink href="/templates/journal-article">journal article</GuideLink>, a{" "}
        <GuideLink href="/templates/research-proposal">research proposal</GuideLink> and a{" "}
        <GuideLink href="/templates/literature-review">literature review</GuideLink>, plus
        coursework formats such as the{" "}
        <GuideLink href="/templates/apa-student-paper">APA student paper</GuideLink>,{" "}
        <GuideLink href="/templates/apa-title-page">APA title page</GuideLink> and{" "}
        <GuideLink href="/templates/mla-paper">MLA paper</GuideLink>.
      </>,
      <>
        The conference drafts (<GuideLink href="/templates/neurips-2026">NeurIPS</GuideLink>,{" "}
        <GuideLink href="/templates/icml-2026">ICML</GuideLink>,{" "}
        <GuideLink href="/templates/iclr-2026">ICLR</GuideLink>,{" "}
        <GuideLink href="/templates/cvpr-2026">CVPR</GuideLink>,{" "}
        <GuideLink href="/templates/aaai-2026">AAAI</GuideLink> and others) follow each
        venue&apos;s layout with standard packages so they compile anywhere; for the
        submission PDF you move the content into the official style file, which the guide
        on each page explains. Submission dates are on the{" "}
        <GuideLink href="/conference-deadlines">conference deadlines</GuideLink> page.
      </>,
      <>
        All templates compile with pdfLaTeX in Overleaf, Octree or a local TeX Live or
        MiKTeX install, and each page has the full source, a PDF preview and a guide to the
        packages and commands it uses.
      </>,
    ],
    faq: [
      {
        question: "Which template should I use for a thesis?",
        answer:
          "Start from the Thesis template for a master's or PhD thesis with chapters, front matter, table of contents and bibliography. The Dissertation template has the same structure with double spacing from setspace and the bibliography listed in the contents via tocbibind. Both use the book class, so your university's own class file can replace it later with few changes.",
      },
      {
        question: "Are the conference templates the official style files?",
        answer:
          "No. They are drafting templates that reproduce the venue's layout with standard LaTeX packages and compile without extra files. Conferences require their official style file for submission; download it from the call for papers and move your text across, which is mostly a preamble change since the body commands are the same.",
      },
      {
        question: "Do the academic templates work in Overleaf?",
        answer:
          "Yes. They compile with pdfLaTeX, the Overleaf default, and use packages that ship with TeX Live. Templates that end with a \\bibliography command expect a references.bib file next to the .tex file.",
      },
    ],
  },
  {
    category: "Presentations",
    slug: "presentations",
    title: "LaTeX Presentation Templates: Beamer Slides & Posters",
    description:
      "Free Beamer templates for LaTeX and Overleaf: a Madrid-theme Beamer presentation template, a dark Beamer theme and A0 research posters. Edit online.",
    h1: "LaTeX Presentation Templates (Beamer)",
    intro: () => [
      <>
        Beamer templates for talks, lectures and poster sessions. The{" "}
        <GuideLink href="/templates/beamer-presentation">Beamer presentation template</GuideLink>{" "}
        is the conventional light deck on the Madrid theme with a title slide, outline and
        section frames; the <GuideLink href="/templates/beamer-dark">Beamer dark theme</GuideLink>{" "}
        is the same layout in 16:9 with a dark palette for dim rooms and screen recordings.
        For poster sessions there is a tikzposter{" "}
        <GuideLink href="/templates/poster">academic poster</GuideLink> and an A0{" "}
        <GuideLink href="/templates/conference-poster">beamerposter research poster</GuideLink>.
      </>,
      <>
        Every Beamer template here uses the <code>beamer</code> class and themes that ship
        with TeX Live, so it compiles in Overleaf, Octree and local installs without extra
        files. Change <code>\usetheme</code> and <code>\usecolortheme</code> to any of the
        standard Beamer themes; the Beamer presentation guide lists them all.
      </>,
    ],
    faq: [
      {
        question: "Which Beamer template should I start from?",
        answer:
          "Use the Beamer Presentation template for a conference talk, seminar or thesis defence: it is the light Madrid look that audiences expect. Switch to the Beamer Dark Theme when you present in a dark room or record your screen. For a poster, pick the Research Poster (beamerposter, A0) if you already know Beamer, or the Academic Poster (tikzposter) for block-based columns.",
      },
      {
        question: "Do the Beamer templates work in Overleaf?",
        answer:
          "Yes. They compile with pdfLaTeX, the Overleaf default, and use only the beamer class and themes that are part of TeX Live. Paste the source into a blank Overleaf project and recompile.",
      },
      {
        question: "How do I change the Beamer theme?",
        answer:
          "Edit the \\usetheme{...} line in the preamble, for example \\usetheme{Berlin} or \\usetheme{Warsaw}, and optionally \\usecolortheme{...} for the colour scheme. The theme table in the Beamer presentation guide describes each standard theme.",
      },
    ],
  },
  {
    category: "Math",
    slug: "math",
    title: "LaTeX Math Templates: Problem Sets, Notes & Cheat Sheets",
    description:
      "Free LaTeX math templates: mathematical document with theorems and proofs, problem set, exercises, exam, notes, formula sheet and algorithm pseudocode.",
    h1: "LaTeX Math Templates",
    intro: () => [
      <>
        Math templates built on <code>amsmath</code>, <code>amssymb</code> and{" "}
        <code>amsthm</code>: a{" "}
        <GuideLink href="/templates/mathematical-document">mathematical document</GuideLink>{" "}
        with theorem, lemma and proof environments, a{" "}
        <GuideLink href="/templates/math-problem-set">problem set</GuideLink> and{" "}
        <GuideLink href="/templates/math-exercises">exercise sheet</GuideLink>, a{" "}
        <GuideLink href="/templates/math-exam">math exam</GuideLink>, compact{" "}
        <GuideLink href="/templates/math-notes">math notes</GuideLink>, a multi-column{" "}
        <GuideLink href="/templates/math-cheat-sheet">cheat sheet</GuideLink> and{" "}
        <GuideLink href="/templates/formula-sheet">formula sheet</GuideLink>, and an{" "}
        <GuideLink href="/templates/algorithm">algorithm pseudocode</GuideLink> template.
      </>,
      <>
        They compile with pdfLaTeX in Overleaf, Octree or any TeX Live install. For
        individual commands, the <GuideLink href="/symbols/math">LaTeX math symbols</GuideLink>{" "}
        reference lists every operator, relation and Greek letter with a copy button.
      </>,
    ],
    faq: [
      {
        question: "Which template has theorem and proof environments?",
        answer:
          "The Mathematical Document template loads amsthm and defines theorem, lemma and definition environments plus proof, with shared numbering. The Math Notes template uses the same amsthm setup with a fancyhdr header.",
      },
      {
        question: "Can I use these for homework?",
        answer:
          "Yes. The Math Problem Set template lists numbered problems with sub-parts and a bonus problem (no answer blocks, so it prints as a clean hand-out), and Math Exercises lists numbered exercises. For write-ups with answers, use the Homework template under Education, which puts a Solution label under each problem. The Homework and Assignment templates under Education add a course header and due date.",
      },
      {
        question: "Do the math templates work in Overleaf?",
        answer:
          "Yes. They use only amsmath, amssymb, amsthm and other packages included in TeX Live, and compile with pdfLaTeX, which is the Overleaf default.",
      },
    ],
  },
  {
    category: "Reports",
    slug: "reports",
    title: "LaTeX Report Templates: Lab, Technical & Project Reports",
    description:
      "Free LaTeX report templates with title page, numbered sections, figures and references: lab report, technical report, project report and internship report.",
    h1: "LaTeX Report Templates",
    intro: () => [
      <>
        Report templates with a title page, numbered sections, figure and table support and a
        reference list: a scientific <GuideLink href="/templates/lab-report">lab report</GuideLink>{" "}
        with abstract, method, results and discussion, a{" "}
        <GuideLink href="/templates/technical-report">technical report</GuideLink> for
        engineering documentation, a <GuideLink href="/templates/project-report">project report</GuideLink>{" "}
        for coursework and capstone projects, and an{" "}
        <GuideLink href="/templates/internship-report">internship report</GuideLink>.
      </>,
      <>
        All of them compile with pdfLaTeX in Overleaf, Octree or a local TeX Live install.
        For a longer document with chapters, see the{" "}
        <GuideLink href="/templates/thesis">thesis template</GuideLink> under Academic;
        for a business audience, the{" "}
        <GuideLink href="/templates/business-report">business report</GuideLink>.
      </>,
    ],
    faq: [
      {
        question: "Which report template should I use for a lab class?",
        answer:
          "The Lab Report template: it has the IMRaD sections (introduction, method, results, discussion) with an abstract and references, and loads graphicx and booktabs for figures and tables.",
      },
      {
        question: "Do the report templates work in Overleaf?",
        answer:
          "Yes. They compile with pdfLaTeX, the Overleaf default, and use packages that ship with TeX Live.",
      },
      {
        question: "How do I add a bibliography to a report?",
        answer:
          "Create a references.bib file, add \\bibliographystyle{plain} and \\bibliography{references} before \\end{document}, cite with \\cite{key}, and compile with pdfLaTeX, BibTeX, then pdfLaTeX twice (latexmk -pdf does this for you).",
      },
    ],
  },
  {
    category: "Business",
    slug: "business",
    title: "Business LaTeX Templates: Invoice, Memo, Minutes & More",
    description:
      "Free business LaTeX templates: invoice, memo, meeting minutes, business plan, business report, newsletter, flyer, leaflet, certificate and business card.",
    h1: "Business LaTeX Templates",
    intro: () => [
      <>
        LaTeX templates for office documents: an <GuideLink href="/templates/invoice">invoice</GuideLink>,{" "}
        <GuideLink href="/templates/memo">memo</GuideLink>,{" "}
        <GuideLink href="/templates/meeting-minutes">meeting minutes</GuideLink>,{" "}
        <GuideLink href="/templates/business-plan">business plan</GuideLink> and{" "}
        <GuideLink href="/templates/business-report">business report</GuideLink>, plus
        print pieces such as a <GuideLink href="/templates/newsletter">newsletter</GuideLink>,{" "}
        <GuideLink href="/templates/flyer">flyer</GuideLink>,{" "}
        <GuideLink href="/templates/leaflet">leaflet</GuideLink>,{" "}
        <GuideLink href="/templates/certificate">certificate</GuideLink> and{" "}
        <GuideLink href="/templates/business-card">business card</GuideLink>.
      </>,
      <>
        They compile with pdfLaTeX in Overleaf, Octree or a local TeX Live install. Each
        template page shows the source and a PDF preview, and the guide explains the
        packages (for example <code>booktabs</code> for invoice tables or{" "}
        <code>multicol</code> for newsletter columns) so you can adapt the layout.
      </>,
    ],
    faq: [
      {
        question: "Can I put a logo on the invoice or letterhead?",
        answer:
          "Yes. The invoice, memo, newsletter and business report templates already load graphicx; add \\includegraphics[width=3cm]{logo.png} in the header block and upload the image next to the .tex file in Overleaf or Octree. For the others, add \\usepackage{graphicx} first.",
      },
      {
        question: "Do the business templates work in Overleaf?",
        answer:
          "Yes. They compile with pdfLaTeX, the Overleaf default, and use packages that ship with TeX Live.",
      },
      {
        question: "Is LaTeX a good choice for business documents?",
        answer:
          "It is when you want consistent typography and a document that regenerates from data or version control, such as recurring invoices or minutes. For one-off documents that colleagues will edit in Word, export the PDF or use the LaTeX to Word converter on this site.",
      },
    ],
  },
  {
    category: "Letters",
    slug: "letters",
    title: "LaTeX Letter Templates: Formal Letter & Recommendation",
    description:
      "Free LaTeX letter templates: a formal letter on the standard letter class and a letter of recommendation with date, salutation and signature block.",
    h1: "LaTeX Letter Templates",
    intro: () => [
      <>
        Two letter templates: a <GuideLink href="/templates/letter">formal letter</GuideLink>{" "}
        built on LaTeX&apos;s standard <code>letter</code> class with sender address, date,
        recipient block, salutation and closing, and a{" "}
        <GuideLink href="/templates/letter-of-recommendation">letter of recommendation</GuideLink>{" "}
        with sender address, date, recipient, body and signature block for academic and professional references.
      </>,
      <>
        For job applications, the <GuideLink href="/templates/cover-letter">cover letter</GuideLink>{" "}
        and <GuideLink href="/templates/motivation-letter">motivation letter</GuideLink> are
        listed under Resume &amp; CV. All of them compile with pdfLaTeX in Overleaf, Octree or
        a local TeX Live install.
      </>,
    ],
    faq: [
      {
        question: "How do I write a letter in LaTeX?",
        answer:
          "Use \\documentclass{letter}, set \\signature and \\address in the preamble, then wrap the body in \\begin{letter}{Recipient address} ... \\end{letter} with \\opening{Dear ...,} and \\closing{Sincerely,}. The Letter template has all of this filled in.",
      },
      {
        question: "Do the letter templates work in Overleaf?",
        answer:
          "Yes. They use the standard letter or article class with geometry and hyperref, and compile with pdfLaTeX, the Overleaf default.",
      },
      {
        question: "Can I add a letterhead or logo?",
        answer:
          "Yes. Neither template loads graphicx, so add \\usepackage{graphicx} to the preamble, put \\includegraphics[width=3cm]{logo.png} inside the \\address block or before \\opening, and upload the image next to the .tex file.",
      },
    ],
  },
  {
    category: "Education",
    slug: "education",
    title: "LaTeX Homework & Assignment Templates for Students | Free",
    description:
      "Free LaTeX homework template, assignment template, worksheet, quiz, syllabus, lecture notes, Cornell notes and grading rubric. Compile in Overleaf.",
    h1: "LaTeX Education Templates: Homework, Assignments & Worksheets",
    intro: () => [
      <>
        Templates for students and teachers. The{" "}
        <GuideLink href="/templates/homework">LaTeX homework template</GuideLink> has a course
        header with name, course and due date and a numbered Problem section with a{" "}
        <code>\textbf{"{"}Solution:{"}"}</code> label under each one; the{" "}
        <GuideLink href="/templates/assignment">LaTeX assignment template</GuideLink> is a
        lighter version for written assignments; and the{" "}
        <GuideLink href="/templates/worksheet">worksheet</GuideLink> lays out practice
        problems in columns.
      </>,
      <>
        For teaching there is a <GuideLink href="/templates/quiz-template">quiz</GuideLink>,{" "}
        <GuideLink href="/templates/syllabus">syllabus</GuideLink>,{" "}
        <GuideLink href="/templates/lecture-notes">lecture notes</GuideLink>,{" "}
        <GuideLink href="/templates/grading-rubric">grading rubric</GuideLink>, printable{" "}
        <GuideLink href="/templates/cornell-notes">Cornell notes</GuideLink> and an{" "}
        <GuideLink href="/templates/interactive-flashcard">interactive flashcard</GuideLink>{" "}
        PDF. All of them compile with pdfLaTeX in Overleaf, Octree or a local TeX Live install.
      </>,
    ],
    faq: [
      {
        question: "Which LaTeX homework template should I use?",
        answer:
          "Use the Homework Template for math, physics or computer science problem sets: it numbers problems, puts a bold Solution: label under each one and prints your name, course and due date in the header. Use the Assignment template for essays and written responses that need only a title block and sections.",
      },
      {
        question: "Do the homework and assignment templates work in Overleaf?",
        answer:
          "Yes. They use geometry, amsmath, amssymb, amsthm, fancyhdr and enumitem, all included in TeX Live, and compile with pdfLaTeX, the Overleaf default.",
      },
      {
        question: "How do I add a new problem?",
        answer:
          "Copy an existing \\section*{Problem 1} block and change the number. In the Homework template, each problem is followed by a \\textbf{Solution:} label and your answer, so a blank version is just the file with the text after each label deleted.",
      },
    ],
  },
  {
    category: "Other",
    slug: "other",
    title: "Other LaTeX Templates: Tables, Calendar, Recipes & More",
    description:
      "Free LaTeX templates that fit no single category: table examples with booktabs, a printable calendar, recipe book, questionnaire and an obituary.",
    h1: "Other LaTeX Templates",
    intro: () => [
      <>
        Templates that do not fit the other categories: a set of{" "}
        <GuideLink href="/templates/table-template">LaTeX table examples</GuideLink> using{" "}
        <code>booktabs</code>, <code>tabularx</code> and <code>multirow</code>, a printable{" "}
        <GuideLink href="/templates/calendar">calendar</GuideLink>, a{" "}
        <GuideLink href="/templates/recipe-book">recipe book</GuideLink>, a{" "}
        <GuideLink href="/templates/questionnaire">questionnaire</GuideLink> and an{" "}
        <GuideLink href="/templates/obituary">obituary</GuideLink>.
      </>,
      <>
        All compile with pdfLaTeX in Overleaf, Octree or a local TeX Live install. If you
        have a table in a spreadsheet, the{" "}
        <GuideLink href="/tools/table-to-latex">table to LaTeX converter</GuideLink> turns a
        CSV export into <code>tabular</code> code you can paste into any of these.
      </>,
    ],
    faq: [
      {
        question: "Where do I find a LaTeX table template?",
        answer:
          "The LaTeX Table Templates page has copyable examples of booktabs tables, multirow and multicolumn headers and coloured rows with xcolor, each with the packages it needs.",
      },
      {
        question: "Do these templates work in Overleaf?",
        answer:
          "Yes. They compile with pdfLaTeX, the Overleaf default, and use packages that ship with TeX Live.",
      },
    ],
  },
];

const bySlug = new Map(TEMPLATE_CATEGORY_PAGES.map((p) => [p.slug, p]));
const byCategory = new Map(TEMPLATE_CATEGORY_PAGES.map((p) => [p.category, p]));

export const templateCategorySlugs: string[] = TEMPLATE_CATEGORY_PAGES.map((p) => p.slug);

export function getTemplateCategoryPage(slug: string): TemplateCategoryPage | undefined {
  return bySlug.get(slug);
}

export function getTemplateCategoryPageByCategory(
  category: TemplateCategory,
): TemplateCategoryPage | undefined {
  return byCategory.get(category);
}

/** Locale-less path of a category landing page, e.g. /templates/resume-cv. */
export function templateCategoryPath(page: Pick<TemplateCategoryPage, "slug">): string {
  return `/templates/${page.slug}`;
}

/** Templates in the category, in dataset order. */
export function templatesInCategory(category: TemplateCategory): Template[] {
  return templates.filter((t) => t.category === category);
}
