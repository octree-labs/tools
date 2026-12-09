import type { Metadata } from "next";
import { generateToolMetadata } from '@/lib/generate-tool-metadata';

const defaultMetadata: Metadata = {
  title: "AI LaTeX Generator – Free Online LaTeX Code Writer & Preview",
  description: "Free AI LaTeX generator: describe a paper, equation, table or Beamer deck in plain English and get complete, compilable LaTeX code with a live PDF preview. No signup.",
  keywords: [
    "AI LaTeX generator",
    "latex generator",
    "generate LaTeX code",
    "LaTeX code generator",
    "AI LaTeX writer",
    "automatic LaTeX generation",
    "text to LaTeX",
    "LaTeX document generator",
    "free LaTeX generator",
    "GPT LaTeX generator",
    "AI academic paper generator",
    "latex tutorial",
    "how to write latex",
    "latex for beginners",
    "learn latex",
    "latex help",
    "latex document creator",
    "chatgpt latex",
    "ai latex",
    "latex assistant",
    "write latex with ai",
    "latex paper generator",
    "academic writing latex",
  ],
  alternates: {
    canonical: '/tools/ai-latex-generator',
  },
  openGraph: {
    title: "AI LaTeX Generator - Write Papers & Documents with AI",
    description: "Generate LaTeX code instantly with AI. Describe your document → get complete, compilable LaTeX. Free, no signup.",
    url: 'https://tools.useoctree.com/tools/ai-latex-generator',
    siteName: 'Octree LaTeX Tools',
    locale: 'en_US',
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: "AI LaTeX Generator - Write Papers & Documents with AI",
    description: "Generate LaTeX code instantly with AI. Describe your document → get complete, compilable LaTeX. Free, no signup.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateToolMetadata(locale, 'ai-latex-generator', defaultMetadata);
}

export default function AILatexGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
} 