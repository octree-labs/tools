import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "LaTeX Word Count: Free Word Counter for .tex & Overleaf",
  description: "Free LaTeX word count online. Paste .tex source from your editor or Overleaf project to count words with texcount, excluding commands, math and comments.",
  keywords: [
    "LaTeX word counter",
    "latex word count",
    "word count latex",
    "count words latex",
    "latex word count online",
    "texcount",
    "word count LaTeX document",
    "texcount online",
    "LaTeX statistics",
    "count words in tex file",
    "LaTeX document length",
    "academic word count",
    "thesis word counter",
    "paper word count",
    "overleaf word count",
    "latex character count",
    "tex word counter",
  ],
  alternates: {
    canonical: '/tools/latex-word-counter',
  },
  openGraph: {
    title: "LaTeX Word Count: Free Word Counter for .tex & Overleaf",
    description: "Free LaTeX word count online. Paste .tex source from your editor or Overleaf project to count words with texcount, excluding commands, math and comments.",
    url: 'https://tools.useoctree.com/tools/latex-word-counter',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "LaTeX Word Count: Free Word Counter for .tex & Overleaf",
    description: "Free LaTeX word count online. Paste .tex source from your editor or Overleaf project to count words with texcount, excluding commands, math and comments.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'latex-word-counter', defaultMetadata);
}

export default function LatexWordCounterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

