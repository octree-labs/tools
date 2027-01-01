import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const title = "MathML to LaTeX Converter: Copy Equations from the Web";
const description =
  "Copy an equation from a web page or paste MathML from Word or MathType. Find the original TeX, convert MathML to LaTeX and check the result in a PDF preview.";

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: [
    "mathml to latex",
    "mathml latex",
    "online mathml editor",
    "convert MathML to LaTeX",
    "MathML to LaTeX converter",
    "MathML to LaTeX online",
    "Mathematical Markup Language to LaTeX",
    "MathML LaTeX converter",
    "free MathML to LaTeX converter",
    "AI MathML to LaTeX converter",
    "MathML parser",
    "mathml to tex",
    "word equation to latex",
    "microsoft equation to latex",
    "office math to latex",
    "omml to latex",
    "mathtype to latex",
    "xml math to latex",
  ],
  alternates: {
    canonical: '/tools/mathml-to-latex',
  },
  openGraph: {
    title,
    description,
    url: 'https://tools.useoctree.com/tools/mathml-to-latex',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'mathml-to-latex', defaultMetadata);
}

export default function MathMLToLatexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 