import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const title = "Equation to LaTeX Converter – Math, Formula & Image to LaTeX";
const description =
  "Free online equation to LaTeX converter. Type a math formula, paste a Word equation, or upload a screenshot or handwritten equation to get clean LaTeX code with live preview.";

const defaultMetadata: Metadata = {
  title,
  description,
  keywords: [
    "equation to latex converter",
    "equation to LaTeX",
    "math equation to latex",
    "convert equation to latex",
    "handwritten equation to latex",
    "math to LaTeX converter",
    "image to LaTeX",
    "screenshot to latex",
    "equation converter",
    "LaTeX equation generator",
    "free LaTeX converter",
    "online equation converter",
    "latex equation editor",
    "equation editor latex",
    "math formula latex",
    "latex formula generator",
    "latex math editor",
    "quadratic formula latex",
    "fraction latex",
    "integral latex",
    "derivative latex",
    "summation latex",
  ],
  openGraph: {
    title,
    description,
    url: 'https://tools.useoctree.com/tools/equation-to-latex',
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
  return generateToolMetadata(locale, 'equation-to-latex', defaultMetadata);
}

export default function EquationToLatexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
