import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "LaTeX Preview & Viewer Online – Free LaTeX Editor & Compiler",
  description: "Live LaTeX preview and online LaTeX viewer. Edit .tex code and render PDFs as you type with full TeX Live (pdfLaTeX, XeLaTeX, LuaLaTeX). Free, no account needed.",
  keywords: [
    "edit latex online",
    "latex online editor",
    "latex online",
    "online tex compiler",
    "LaTeX preview",
    "online LaTeX editor",
    "LaTeX live preview",
    "LaTeX compiler online",
    "free LaTeX editor",
    "LaTeX PDF preview",
    "LaTeX online",
    "real-time LaTeX compiler",
    "LaTeX playground",
    "latex renderer",
    "render latex",
    "latex rendering",
    "overleaf alternative",
    "overleaf alternatives",
    "alternative to overleaf",
    "latex editor online free",
    "latex viewer",
    "latex to pdf",
    "latex pdf",
    "pdf latex",
    "compile latex online",
    "latex compiler free",
    "write latex online",
    "latex sandbox",
  ],
  alternates: {
    canonical: '/tools/latex-preview',
  },
  openGraph: {
    title: "LaTeX Preview & Viewer Online – Free LaTeX Editor & Compiler",
    description: "Live LaTeX preview and PDF viewer online. Full TeX Live, no account needed.",
    url: 'https://tools.useoctree.com/tools/latex-preview',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "LaTeX Preview & Viewer Online – Free LaTeX Editor & Compiler",
    description: "Live LaTeX preview and PDF viewer online. Full TeX Live, no account needed.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'latex-preview', defaultMetadata);
}

export default function LatexPreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 