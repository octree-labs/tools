import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "Math to LaTeX Converter: Handwritten & Image Equations",
  description: "Convert handwritten math to LaTeX. Upload a photo, scan or screenshot of an equation and get clean LaTeX with a compiled PDF preview. Free, no account.",
  keywords: [
    "convert handwritten math to LaTeX",
    "math into latex",
    "online latex converter",
    "equations to latex converter",
    "math equation to LaTeX converter",
    "convert math to LaTeX online",
    "math formula to LaTeX converter",
    "convert math equation to LaTeX",
    "LaTeX math converter online",
    "handwritten equation to LaTeX",
    "math text to LaTeX",
    "free math to LaTeX converter",
    "AI LaTeX converter",
    "image to LaTeX math",
    "photo to LaTeX",
    "mathpix alternative",
    "mathpix free",
    "snip math to latex",
    "ocr math to latex",
    "scan equation to latex",
    "picture to latex",
    "math ocr",
    "latex math equation",
    "formula to latex",
    "math symbol recognition",
  ],
  alternates: {
    canonical: '/tools/math-to-latex',
  },
  openGraph: {
    title: "Math to LaTeX Converter: Handwritten & Image Equations",
    description: "Convert handwritten math to LaTeX. Upload a photo, scan or screenshot of an equation and get clean LaTeX with a compiled PDF preview. Free, no account.",
    url: 'https://tools.useoctree.com/tools/math-to-latex',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Math to LaTeX Converter: Handwritten & Image Equations",
    description: "Convert handwritten math to LaTeX. Upload a photo, scan or screenshot of an equation and get clean LaTeX with a compiled PDF preview. Free, no account.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'math-to-latex', defaultMetadata);
}

export default function MathToLatexLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 