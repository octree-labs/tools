import { Cmd, IntroLink } from "@/lib/symbol-intros/ui";
import type { FaqJsonLdItem } from "@/lib/json-ld";
import { LocalizedToolSeoContent } from "@/lib/tool-seo";

const steps = [
  {
    title: "Save your table as CSV",
    body: "In Excel choose File > Save As > CSV (Comma delimited); in Google Sheets choose File > Download > Comma-separated values. Keep the header row as the first line.",
  },
  {
    title: "Upload the .csv file",
    body: "Drop the file onto the upload area or click to choose it. The LaTeX table streams into the Code tab as a complete document.",
  },
  {
    title: "Preview and export",
    body: "Open the Preview tab to compile the table to PDF, then export the .tex file, the PDF or a JPG image, or open it in Octree to place the table in your paper.",
  },
];

const tips = [
  {
    title: "Special characters break the table",
    body: (
      <>
        <Cmd>&amp;</Cmd>, <Cmd>%</Cmd>, <Cmd>$</Cmd>, <Cmd>#</Cmd> and <Cmd>_</Cmd> in cells must be
        escaped as <Cmd>\&amp;</Cmd>, <Cmd>\%</Cmd>, <Cmd>\$</Cmd>, <Cmd>\#</Cmd> and <Cmd>\_</Cmd>.
        If the preview fails, the log names the row to fix.
      </>
    ),
  },
  {
    title: "Table runs off the page",
    body: (
      <>
        Wide tables overflow the text width. Use landscape pages, a smaller font such as{" "}
        <Cmd>\small</Cmd>, or wrap the tabular in <Cmd>\resizebox{"{\\textwidth}{!}{...}"}</Cmd>{" "}
        from graphicx.
      </>
    ),
  },
  {
    title: "Large spreadsheets get cut off",
    body: "Each conversion returns about 2,000 tokens of LaTeX, which fits a table of a few dozen rows. Split bigger sheets into several CSV files, or keep only the rows the paper needs.",
  },
];

const faq: FaqJsonLdItem[] = [
  {
    question: "How do I convert an Excel table to LaTeX?",
    answer:
      "Save the sheet as a CSV file in Excel (File > Save As > CSV (Comma delimited)), then upload the .csv here. The tool does not read .xlsx files directly, but a CSV export of the sheet carries the same cell values. You get a booktabs table inside a complete LaTeX document that you can preview, download and paste into your paper.",
  },
  {
    question: "How do I convert CSV to a LaTeX table?",
    answer:
      "Upload the .csv file. The first line is treated as the header row, each further line becomes a table row, and commas separate the columns. The result is a tabular environment with booktabs rules inside a complete document, compiled to PDF in the Preview tab so you can check the alignment before copying it.",
  },
  {
    question: "Can I convert a Google Sheets table to LaTeX?",
    answer:
      "Yes. In Google Sheets choose File > Download > Comma-separated values (.csv), which exports the current sheet, then upload that file here. Numbers and Libre Office Calc export CSV the same way.",
  },
  {
    question: "Which file formats does the LaTeX table generator accept?",
    answer:
      "Only .csv files. Excel, Google Sheets, LibreOffice Calc and Numbers can all export a sheet as CSV. JSON, .xlsx and pasted tables are not accepted on this page.",
  },
  {
    question: "Does the output use booktabs?",
    answer:
      "Yes. The generated document loads booktabs, and the table normally uses its \\toprule, \\midrule and \\bottomrule rules. Copy the tabular or table environment into your own document and add \\usepackage{booktabs} to its preamble.",
  },
  {
    question: "Is the Excel to LaTeX converter free?",
    answer:
      "Yes, it is free and needs no account. The table is written by an AI model (OpenAI gpt-5.4-nano), so check numbers and column alignment in the preview before you use it.",
  },
];

function ExcelAndCsvSections() {
  return (
    <>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">Excel to LaTeX</h3>
      <p className="mb-4">
        Excel cannot save a table as LaTeX, and this converter does not open .xlsx workbooks,
        so the route is through CSV. Select the sheet with your table, choose{" "}
        <strong>File &gt; Save As</strong> and pick <strong>CSV (Comma delimited)</strong>; Excel
        exports the active sheet only, which is what you want. Upload that file above and the
        header row becomes the bold first line of the table, every other row becomes a{" "}
        <Cmd>tabular</Cmd> row, and numbers keep the formatting they had as text. Dates and
        percentages are exported as they are displayed, so set the number format in Excel
        first if you want fewer decimals.
      </p>
      <p className="mb-8">
        Formulas are exported as their values, merged cells become one filled cell followed by
        empty ones, and colour, borders and column widths are dropped; add{" "}
        <Cmd>\multicolumn</Cmd> or column types afterwards if you need them. If your sheet uses
        semicolons as separators (common in European Excel locales), choose the plain{" "}
        <em>CSV (Comma delimited)</em> option rather than <em>CSV UTF-8</em> with a regional
        separator, or the whole row lands in one column.
      </p>

      <h3 className="text-xl font-semibold text-gray-900 mb-3">CSV to LaTeX table</h3>
      <p className="mb-4">
        A CSV file is the simplest table format there is: one line per row, commas between
        cells, with the first line as the header. The converter reads the file in your browser,
        sends the text to the AI model and gets back a complete document with a{" "}
        <Cmd>tabular</Cmd> (normally inside a <Cmd>table</Cmd> float) that has one column per
        CSV field and <Cmd>\toprule</Cmd>, <Cmd>\midrule</Cmd> and <Cmd>\bottomrule</Cmd> from
        booktabs. The
        Preview tab compiles it so you can see the typeset result.
      </p>
      <p className="mb-4">
        To use the table in your own paper, copy everything from <Cmd>\begin{"{table}"}</Cmd> to{" "}
        <Cmd>\end{"{table}"}</Cmd> and add <Cmd>\usepackage{"{booktabs}"}</Cmd> to your
        preamble. Quoted cells that contain commas and UTF-8 characters are normally read
        correctly, since a model rather than a fixed parser reads the file, but
        LaTeX special characters such as <Cmd>%</Cmd> and <Cmd>&amp;</Cmd> inside cells still
        need escaping if the preview reports an error.
      </p>
    </>
  );
}

export default function TableToLatexSeoContent({ locale }: { locale?: string }) {
  return (
    <LocalizedToolSeoContent
      slug="table-to-latex"
      locale={locale}
      heading="Excel to LaTeX table converter (CSV, Excel, Google Sheets)"
      intro={
        <>
          <p>
            This Excel to LaTeX table converter turns a spreadsheet table into a typeset LaTeX
            table. Export the sheet from Excel, Google Sheets or any spreadsheet as a .csv file
            and upload it; an AI model (OpenAI gpt-5.4-nano) writes a complete LaTeX document
            around a <Cmd>tabular</Cmd> environment, loading booktabs for clean horizontal
            rules and setting the header row and column alignment. Save the sheet as CSV first,
            since .xlsx files are not read directly.
          </p>
          <p>
            The Preview tab compiles the table with a full TeX Live distribution on the Octree
            compile service, so you see the result before you export the .tex file, a PDF or a
            JPG image. The file is read in your browser and sent as text, and each conversion
            returns about 2,000 tokens of LaTeX, which fits a results table of a few dozen rows.
            It is free and needs no account.
          </p>
        </>
      }
      stepsHeading="How to convert an Excel or CSV table to LaTeX"
      steps={steps}
      extraSection={<ExcelAndCsvSections />}
      tipsHeading="Common table problems and how to fix them"
      tips={tips}
      faqHeading="Excel and CSV to LaTeX FAQ"
      faq={faq}
      related={
        <>
          Learn tabular, multirow and column types in the{" "}
          <IntroLink href="https://www.useoctree.com/learn/tables" external>
            LaTeX tables guide
          </IntroLink>
          , plot the same data with the{" "}
          <IntroLink href="/tools/pgfplots-generator">PGFPlots generator</IntroLink>, or see all{" "}
          <IntroLink href="/tools/latex-converter">LaTeX converters</IntroLink>.
        </>
      }
    />
  );
}
