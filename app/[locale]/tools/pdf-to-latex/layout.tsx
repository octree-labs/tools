import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "PDF to LaTeX Converter – Convert PDF to LaTeX Online Free",
  description: "Free online PDF to LaTeX converter. Upload a PDF with math equations, tables or text and get clean, compilable LaTeX code with a live PDF preview—no signup needed.",
  keywords: [
    "convert PDF to LaTeX",
    "PDF to LaTeX converter",
    "PDF to LaTeX online",
    "convert PDF document to LaTeX",
    "PDF LaTeX converter",
    "free PDF to LaTeX converter",
    "AI PDF to LaTeX converter",
    "PDF math to LaTeX",
    "extract LaTeX from PDF",
    "latex pdf",
    "pdf latex",
    "latex to pdf converter",
    "pdf to tex",
    "ocr pdf to latex",
    "scan pdf to latex",
    "pdf equation to latex",
    "pdf formula to latex",
    "mathpix alternative",
    "extract equations from pdf",
  ],
  alternates: {
    canonical: '/tools/pdf-to-latex',
  },
  openGraph: {
    title: "Convert PDF to LaTeX - Free Online Converter",
    description: "AI-powered converter for PDF documents to LaTeX code with instant preview",
    url: 'https://tools.useoctree.com/tools/pdf-to-latex',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Convert PDF to LaTeX - Free Online Converter",
    description: "AI-powered converter for PDF documents to LaTeX code with instant preview",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'pdf-to-latex', defaultMetadata);
}

export default function PdfToLatexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 