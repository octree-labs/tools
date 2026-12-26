import {
  GuideCode,
  GuideFaq,
  GuideH2,
  GuideLink,
  GuideOl,
  GuideP,
  GuidePre,
  GuideTable,
  GuideUl,
  type GuideFaqItem,
} from "./ui";

const faq: GuideFaqItem[] = [
  {
    question: "Does this Beamer template work in Overleaf?",
    answer:
      "Yes. It uses only the beamer document class with the built-in Madrid theme and the default colour theme, and loads no extra packages. Paste the source into a blank Overleaf project, Octree or any TeX Live or MiKTeX install and it compiles unchanged with pdfLaTeX, which is the Overleaf default.",
  },
  {
    question: "How do I make the slides 16:9 instead of 4:3?",
    answer:
      "Add the aspectratio option to the class line: \\documentclass[aspectratio=169]{beamer}. Beamer's default is 4:3 (128 by 96 mm); 169 gives 160 by 90 mm, which fills modern projectors and video calls. 1610 and 43 are also accepted.",
  },
  {
    question: "Which Beamer themes can I use instead of Madrid?",
    answer:
      "Any theme that ships with beamer works by changing \\usetheme{Madrid}: AnnArbor, Berlin, Boadilla, CambridgeUS, Copenhagen, Darmstadt, Frankfurt, Singapore and Warsaw are common choices. Colour themes such as beaver, crane, dolphin, seahorse and whale go in \\usecolortheme{...}. The third-party metropolis theme also works but looks best with XeLaTeX or LuaLaTeX because it is designed around the Fira fonts.",
  },
  {
    question: "Which Beamer theme should I use?",
    answer:
      "For a conference talk or thesis defence, Madrid, Boadilla or CambridgeUS: a coloured title bar and a footline with your name and the slide number, no sidebar eating width. For a lecture with many sections, Berlin, Frankfurt or Singapore show progress dots per section in the headline. For a sidebar outline, Berkeley or Goettingen. Pittsburgh, Rochester and default are the plainest and suit dense technical slides. Pick one, then adjust colours with \\usecolortheme rather than switching themes again.",
  },
  {
    question: "Where can I download a Beamer template?",
    answer:
      "Click View Source on this page and save the code as slides.tex, or View PDF to download the compiled slides. The Beamer class and all 27 standard themes are part of TeX Live and MiKTeX, so there is nothing else to download; the same template also opens directly in Octree or a blank Overleaf project.",
  },
  {
    question: "Why does the footline show a long title or my full university name?",
    answer:
      "Madrid prints the author, institute, title and date in the footline using the short forms of those fields. Give each one a short version in square brackets, for example \\title[Short title]{Full Presentation Title} and \\institute[ABC]{Alpha Beta College}, and the footline uses the short text while the title slide keeps the long one.",
  },
  {
    question: "How do I make a printable handout from the slides?",
    answer:
      "Add handout to the class options (\\documentclass[handout]{beamer}). Overlays from \\pause and <2-> specifications collapse into one page per frame. To print several frames per sheet, add \\usepackage{pgfpages} and \\pgfpagesuselayout{4 on 1}[a4paper,border shrink=5mm] to the preamble.",
  },
];

export default function BeamerPresentationGuide() {
  return (
    <article>
      <GuideH2 id="what-is-it">A Beamer presentation template for LaTeX and Overleaf</GuideH2>
      <GuideP>
        This is a free Beamer presentation template for LaTeX and Overleaf: a short, clean
        starting deck built on the standard <GuideCode>beamer</GuideCode> class with the
        built-in <GuideCode>Madrid</GuideCode> theme and the default colour theme. Of all
        the Beamer templates people start from, Madrid is one of the most widely used for
        academic talks because it gives you a coloured frame title bar, rounded blocks and
        a three-part footline with author, title and slide number, without any setup. The
        guide below also lists every standard Beamer theme and colour theme, so you can
        restyle this Beamer template with a one-line change.
      </GuideP>
      <GuideP>
        The template loads no packages beyond Beamer itself, so it is an Overleaf Beamer
        template in the practical sense: paste it into a blank Overleaf project, open it
        in Octree, or compile it on any TeX Live or MiKTeX install, and it builds with
        pdfLaTeX on the first try. The sample deck has a title slide, a table of contents
        generated from <GuideCode>\section</GuideCode> commands, and Introduction, Main
        Content and Conclusion frames that you replace with your own material.
      </GuideP>
      <GuideP>
        If you are comparing Beamer templates, start here when you want the conventional
        look that reviewers and examiners expect for a conference talk, thesis defence or
        lecture. For a dark slide deck, see the{" "}
        <GuideLink href="/templates/beamer-dark">Beamer dark theme</GuideLink>, and for
        an A0 poster made with Beamer, the{" "}
        <GuideLink href="/templates/conference-poster">conference poster</GuideLink>{" "}
        template.
      </GuideP>

      <GuideH2 id="included">What is included</GuideH2>
      <GuideUl>
        <li>
          <GuideCode>{"\\documentclass{beamer}"}</GuideCode> with{" "}
          <GuideCode>{"\\usetheme{Madrid}"}</GuideCode> and{" "}
          <GuideCode>{"\\usecolortheme{default}"}</GuideCode>
        </li>
        <li>
          Title page from <GuideCode>\title</GuideCode>, <GuideCode>\author</GuideCode>,{" "}
          <GuideCode>\institute</GuideCode> and <GuideCode>\date</GuideCode>
        </li>
        <li>An automatic Table of Contents frame</li>
        <li>Three sections (Introduction, Main Content, Conclusion), each with a frame</li>
        <li>An itemize list frame you can copy for bullet slides</li>
        <li>No external packages, fonts or images, so it compiles anywhere</li>
      </GuideUl>

      <GuideH2 id="how-to-use">How to use it</GuideH2>
      <GuideOl>
        <li>
          Click <em>Open as Template</em> to edit in Octree with a live PDF preview, or{" "}
          <em>View Source</em> and paste the code into a new Overleaf project or a local{" "}
          <GuideCode>slides.tex</GuideCode>.
        </li>
        <li>
          Compile with pdfLaTeX (<GuideCode>latexmk -pdf slides.tex</GuideCode>). XeLaTeX
          and LuaLaTeX also work; you only need them if you switch to system fonts with{" "}
          <GuideCode>fontspec</GuideCode> or use the metropolis theme.
        </li>
        <li>
          Edit the title block at the top of the file: <GuideCode>\title</GuideCode>,{" "}
          <GuideCode>\author</GuideCode>, <GuideCode>\institute</GuideCode> and{" "}
          <GuideCode>\date</GuideCode> fill both the title slide and the footline.
        </li>
        <li>
          Add a slide by copying a <GuideCode>{"\\begin{frame} ... \\end{frame}"}</GuideCode>{" "}
          block. Put <GuideCode>\section</GuideCode> before a group of frames so it shows
          in the table of contents.
        </li>
        <li>Compile twice so the table of contents and slide numbers are up to date.</li>
      </GuideOl>

      <GuideH2 id="customise">Customise the template</GuideH2>
      <GuideP>
        <strong>Change the theme and colours.</strong> The two lines after the class
        control the whole look. Swap the layout theme and colour theme independently, and
        remove the navigation symbols in the bottom right corner, which most speakers
        never use:
      </GuideP>
      <GuidePre>{`\\documentclass[aspectratio=169]{beamer}
\\usetheme{Madrid}
\\usecolortheme{beaver}   % or crane, dolphin, seahorse, whale
\\setbeamertemplate{navigation symbols}{}`}</GuidePre>
      <GuideP>
        <strong>Give the footline short fields.</strong> Madrid prints author, institute
        and title in the footline, so long names overflow. Use the optional short forms:
      </GuideP>
      <GuidePre>{`\\title[Short Title]{A Much Longer Presentation Title}
\\author[A.~Author]{Alice Author}
\\institute[UoX]{University of Example}`}</GuidePre>
      <GuideP>
        <strong>Show an outline at every section.</strong> Put this in the preamble and
        Beamer inserts an outline frame with the current section highlighted each time a
        new <GuideCode>\section</GuideCode> starts:
      </GuideP>
      <GuidePre>{`\\AtBeginSection[]{
  \\begin{frame}
    \\frametitle{Outline}
    \\tableofcontents[currentsection]
  \\end{frame}
}`}</GuidePre>

      <GuideH2 id="themes">Beamer themes</GuideH2>
      <GuideP>
        Beamer ships 27 presentation themes, most named after cities where the theme was
        first used. A presentation theme fixes the layout (headline, footline, sidebar,
        block shape); a separate colour theme fixes the palette. Both are one line in the
        preamble of this template, and the themes ship with every TeX Live and MiKTeX
        install, so the &quot;Overleaf themes&quot; people search for are these same files:
        Overleaf runs the full TeX Live, and each one works there unchanged.
      </GuideP>
      <GuidePre>{`\\usetheme{Warsaw}        % layout: any theme in the table below
\\usecolortheme{seahorse} % palette: any colour theme in the list below`}</GuidePre>
      <GuideTable
        headers={["Theme", "Layout"]}
        rows={[
          [<GuideCode key="t">default</GuideCode>, "No headline or footline; blue frame titles and square blocks. The plainest starting point."],
          [<GuideCode key="t">AnnArbor</GuideCode>, "Boadilla layout (info footline, no headline) in the maize-and-blue wolverine colours."],
          [<GuideCode key="t">Antibes</GuideCode>, "Tree headline showing title, section and subsection in stacked dark blue bars."],
          [<GuideCode key="t">Bergen</GuideCode>, "Wide left sidebar listing the sections; square-cornered blocks."],
          [<GuideCode key="t">Berkeley</GuideCode>, "Left sidebar with the full outline and a dark blue title bar across the top."],
          [<GuideCode key="t">Berlin</GuideCode>, "Miniframes headline: section names with one dot per frame; split footline with author and title."],
          [<GuideCode key="t">Boadilla</GuideCode>, "No headline; three-part info footline with author, title, date and slide number. Light and compact."],
          [<GuideCode key="t">CambridgeUS</GuideCode>, "Boadilla layout in dark red and grey (the beaver colours)."],
          [<GuideCode key="t">Copenhagen</GuideCode>, "Split headline with section and subsection, author/title footline, rounded blocks: Warsaw without the shadows."],
          [<GuideCode key="t">Darmstadt</GuideCode>, "Miniframes headline with navigation dots and rounded blocks; no footline."],
          [<GuideCode key="t">Dresden</GuideCode>, "Miniframes headline like Berlin, with the frame title in a coloured bar and a split footline."],
          [<GuideCode key="t">Frankfurt</GuideCode>, "Smooth gradient headline bars with section dots and no subsection row."],
          [<GuideCode key="t">Goettingen</GuideCode>, "Right sidebar with the outline in light grey-blue tones."],
          [<GuideCode key="t">Hannover</GuideCode>, "Left sidebar with the outline; frame titles set to the right of it with little decoration."],
          [<GuideCode key="t">Ilmenau</GuideCode>, "Smooth headline bars like Frankfurt plus an info footline with author, institute, title and date."],
          [<GuideCode key="t">JuanLesPins</GuideCode>, "Antibes' tree headline with smooth gradient shading instead of hard-edged bars."],
          [<GuideCode key="t">Luebeck</GuideCode>, "Split headline showing section and subsection; square-cornered blocks."],
          [<GuideCode key="t">Madrid</GuideCode>, "Coloured frame title bar and Boadilla's info footline. The theme used by this template."],
          [<GuideCode key="t">Malmoe</GuideCode>, "Split headline and footline with a flat, square-cornered look."],
          [<GuideCode key="t">Marburg</GuideCode>, "Right sidebar with the full outline and a coloured frame title."],
          [<GuideCode key="t">Montpellier</GuideCode>, "Tree headline (title, section, subsection) separated by thin rules on a white background."],
          [<GuideCode key="t">PaloAlto</GuideCode>, "Left sidebar with the outline and a dark title bar across the top of each frame."],
          [<GuideCode key="t">Pittsburgh</GuideCode>, "Nothing but a right-aligned frame title: no headline, footline or sidebar."],
          [<GuideCode key="t">Rochester</GuideCode>, "A coloured frame title bar across the top; no headline, footline or navigation."],
          [<GuideCode key="t">Singapore</GuideCode>, "Pale grey smooth headline bars with section dots; one of the lightest themes."],
          [<GuideCode key="t">Szeged</GuideCode>, "Smooth headline bars with horizontal rules above and below the frame title."],
          [<GuideCode key="t">Warsaw</GuideCode>, "Split headline and footline, rounded blocks with shadows, dark blue. The most used Beamer theme."],
        ]}
      />
      <GuideP>
        <strong>Beamer colour themes.</strong> The complete colour themes recolour the
        whole deck: <GuideCode>albatross</GuideCode> (blue text on dark blue),{" "}
        <GuideCode>beaver</GuideCode> (dark red titles on white and grey),{" "}
        <GuideCode>beetle</GuideCode> (grey text on dark grey),{" "}
        <GuideCode>crane</GuideCode> (yellow and orange), <GuideCode>dove</GuideCode>{" "}
        (greyscale, good for printing), <GuideCode>fly</GuideCode> (flat grey),{" "}
        <GuideCode>seagull</GuideCode> (shades of grey with a white canvas) and{" "}
        <GuideCode>wolverine</GuideCode> (maize and blue). The outer colour themes change
        only the headline, footline and sidebar: <GuideCode>whale</GuideCode> (dark blue,
        the default in most themes), <GuideCode>seahorse</GuideCode> (light blue and
        lavender) and <GuideCode>dolphin</GuideCode> (near-white). The inner colour themes
        change only blocks: <GuideCode>lily</GuideCode> (uncoloured block bodies),{" "}
        <GuideCode>orchid</GuideCode> (white text on dark block titles) and{" "}
        <GuideCode>rose</GuideCode> (light block backgrounds). Outer and inner colour
        themes combine: <GuideCode>{"\\usecolortheme{seahorse}\\usecolortheme{rose}"}</GuideCode>.
        For the full guide to the class, see{" "}
        <GuideLink href="https://www.useoctree.com/learn/beamer" external>
          Beamer presentations in LaTeX
        </GuideLink>
        .
      </GuideP>

      <GuideH2 id="comparison">Other Beamer templates</GuideH2>
      <GuideP>
        All Beamer templates on this site compile with pdfLaTeX and use only themes and
        packages from TeX Live, so they open in Overleaf and Octree without extra files.
        The <GuideLink href="/templates/presentations">LaTeX presentation templates</GuideLink>{" "}
        page lists them together.
      </GuideP>
      <GuideTable
        headers={["Template", "Look", "Compiler"]}
        rows={[
          [<strong key="b">Beamer Presentation</strong>, "Madrid, light, 4:3", "pdfLaTeX"],
          [
            <GuideLink key="d" href="/templates/beamer-dark">
              Beamer Dark Theme
            </GuideLink>,
            "Madrid with a dark palette, 16:9",
            "pdfLaTeX",
          ],
          [
            <GuideLink key="p" href="/templates/conference-poster">
              Conference Poster
            </GuideLink>,
            "A0 beamerposter",
            "pdfLaTeX",
          ],
          [
            <GuideLink key="a" href="/templates/poster">
              Academic Poster
            </GuideLink>,
            "A0 tikzposter (not Beamer, same workflow)",
            "pdfLaTeX",
          ],
        ]}
      />

      <GuideH2 id="faq">Beamer template FAQ</GuideH2>
      <GuideFaq items={faq} />
    </article>
  );
}
