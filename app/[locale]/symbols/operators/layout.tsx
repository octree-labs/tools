import { Metadata } from "next";
import { generateSymbolMetadata } from '@/lib/generate-symbol-metadata';

const defaultMetadata: Metadata = {
  title: "LaTeX Math Operators: XOR ⊕, Tensor Product ⊗, Odot ⊙, Times",
  description: "LaTeX math operators, copy-ready: XOR \\oplus, tensor product \\otimes, \\odot, \\times, \\cdot, \\circ, big operators like \\bigoplus, and \\DeclareMathOperator.",
  keywords: [
    "latex math operators",
    "xor latex",
    "tensor product latex",
    "latex mathoperator",
    "latex circle plus",
    "declaremathoperator",
    "math operators symbols",
    "binary operators latex",
    "latex operators",
    "direct sum symbol",
    "tensor product symbol",
    "composition symbol",
    "oplus latex",
    "otimes latex",
    "odot latex",
    "star latex",
    "circ latex",
    "nabla latex",
    "triangle latex",
    "wedge vee latex",
    "cup cap latex",
    "dagger latex",
    "latex binary operators",
    "advanced math operators",
    "math symbols",
    "symbol copy paste",
  ],
  openGraph: {
    title: "LaTeX Math Operators: XOR ⊕, Tensor Product ⊗, Odot ⊙, Times",
    description: "Binary and big operators in LaTeX, XOR and the tensor product, and how to declare your own with \\DeclareMathOperator.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateSymbolMetadata(locale, 'operators', defaultMetadata);
}

export default function OperatorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

