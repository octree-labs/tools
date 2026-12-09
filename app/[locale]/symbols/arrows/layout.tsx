import { Metadata } from "next";
import { generateSymbolMetadata } from '@/lib/generate-symbol-metadata';

const defaultMetadata: Metadata = {
  title: "LaTeX Arrows – Right (\\rightarrow), Double (\\Rightarrow) & More",
  description: "Copy every arrow in LaTeX: \\rightarrow (\\to), \\Rightarrow, \\leftrightarrow, \\mapsto, \\xrightarrow{text}, \\overleftrightarrow{AB} and inhibition arrows. Includes packages, math vs text mode & examples.",
  keywords: [
    // Core keywords
    "latex symbols",
    "math symbols",
    "symbol copy paste",
    "unicode math symbols",
    // Arrow keywords
    "latex arrows",
    "arrow latex",
    "arrows in latex",
    "arrow in latex",
    "latex inhibition arrow",
    "inhibition arrow latex",
    "latex arrow with text above",
    "xrightarrow latex",
    "overleftrightarrow latex",
    "latex arrow symbols",
    "latex right arrow",
    "right arrow latex",
    "latex left arrow",
    "latex double arrow",
    "double arrow latex",
    "double right arrow latex",
    "latex implies arrow",
    "latex mapsto",
    "rightarrow latex",
    "leftarrow latex",
    "leftrightarrow latex",
    "Rightarrow latex",
    "Leftrightarrow latex",
    "latex up arrow",
    "latex down arrow",
    "latex long arrow",
    "latex harpoon",
    "latex hook arrow",
    "surjective arrow latex",
    "directional arrows latex",
    "inference symbols",
    "logical equivalence symbol",
  ],
  openGraph: {
    title: "LaTeX Arrows – Right (\\rightarrow), Double (\\Rightarrow) & More",
    description: "How to write an arrow in LaTeX: copy-ready commands for right, double, long, labeled and inhibition arrows.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateSymbolMetadata(locale, 'arrows', defaultMetadata);
}

export default function ArrowsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
