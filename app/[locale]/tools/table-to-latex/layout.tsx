import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "Excel to LaTeX Table Converter (CSV, Excel, Google Sheets)",
  description: "Convert Excel, Google Sheets or CSV tables to LaTeX. Export the sheet as CSV, upload it and get a booktabs tabular with a PDF preview. Free, no sign-up.",
  keywords: [
    "csv to latex",
    "csv latex",
    "excel latex",
    "excel table latex",
    "latex table generator",
    "table generator latex",
    "create latex table",
    "online table generator latex",
    "convert Excel to LaTeX",
    "CSV to LaTeX converter",
    "Excel to LaTeX converter",
    "Excel to LaTeX online",
    "free Excel to LaTeX converter",
    "CSV to LaTeX table",
    "Excel to LaTeX table",
    "spreadsheet to LaTeX",
    "table to LaTeX",
    "latex table creator",
    "latex table maker online",
    "generate latex table",
    "latex table from data",
    "tabular latex generator",
    "booktabs table generator",
  ],
  alternates: {
    canonical: '/tools/table-to-latex',
  },
  openGraph: {
    title: "Excel to LaTeX Table Converter (CSV, Excel, Google Sheets)",
    description: "Convert Excel, Google Sheets or CSV tables to LaTeX. Export the sheet as CSV, upload it and get a booktabs tabular with a PDF preview. Free, no sign-up.",
    url: 'https://tools.useoctree.com/tools/table-to-latex',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Excel to LaTeX Table Converter (CSV, Excel, Google Sheets)",
    description: "Convert Excel, Google Sheets or CSV tables to LaTeX. Export the sheet as CSV, upload it and get a booktabs tabular with a PDF preview. Free, no sign-up.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'table-to-latex', defaultMetadata);
}

export default function TableToLatexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 