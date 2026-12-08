import type { Metadata } from "next";
import localFont from 'next/font/local';
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientBootstrap from "@/components/ClientBootstrap";
import { PostHogProvider } from "@/components/providers/posthog";
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next";
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages, setRequestLocale, getTranslations } from 'next-intl/server';
import { routing } from '@/src/i18n/routing';
import { notFound } from 'next/navigation';
import { DEFAULT_OG_IMAGES, generateAlternates, localizedPath, toLanguageTag } from '@/lib/seo';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

const satoshi = localFont({
  src: [
    {
      path: '../fonts/Satoshi-Variable.woff2',
      style: 'normal',
    },
    {
      path: '../fonts/Satoshi-VariableItalic.woff2',
      style: 'italic',
    },
  ],
  display: 'swap',
});

const localeToOgLocale: Record<string, string> = {
  en: 'en_US',
  es: 'es_ES',
  fr: 'fr_FR',
  pt: 'pt_BR',
  cn: 'zh_CN',
  ar: 'ar_SA',
  de: 'de_DE',
  ja: 'ja_JP',
  it: 'it_IT',
  ko: 'ko_KR',
  id: 'id_ID',
  ms: 'ms_MY',
  fil: 'fil_PH',
  ru: 'ru_RU',
  vi: 'vi_VN',
  nl: 'nl_NL',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  
  const baseTitle = t('site.title');
  const description = t('site.description');
  const keywords = t('site.keywords');
  const isDefaultLocale = locale === 'en';
  const title = isDefaultLocale
    ? baseTitle
    : {
        default: baseTitle,
        template: `%s [${locale.toUpperCase()}]`,
      };
  
  return {
    title,
    description,
    keywords: keywords.split(', '),
    metadataBase: new URL('https://tools.useoctree.com'),
    // Root-path alternates: only correct for the homepage. Every nested
    // segment (symbols hub + categories, templates list + [slug], tools) must
    // override `alternates` with its own path, otherwise it inherits the
    // homepage canonical/hreflang set. See lib/seo.ts and the metadata helpers.
    alternates: generateAlternates('', locale),
    openGraph: {
      title,
      description,
      url: localizedPath('', locale),
      siteName: 'Octree LaTeX Tools',
      locale: localeToOgLocale[locale] || 'en_US',
      type: "website",
      images: DEFAULT_OG_IMAGES,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: DEFAULT_OG_IMAGES,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Ensure that the incoming locale is valid
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Enable static rendering
  setRequestLocale(locale);

  // Get messages for the locale
  const messages = await getMessages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Octree LaTeX Tools',
    description: 'Free LaTeX tools: AI-powered converter for math equations, images & PDFs. 60+ professional templates for resume, CV, thesis, beamer, homework, obituary, interactive flashcards. Live PDF preview.',
    url: 'https://tools.useoctree.com',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Organization',
      name: 'Octree',
      url: 'https://useoctree.com',
    },
    featureList: [
      'AI-powered handwritten math to LaTeX converter',
      'PDF to LaTeX converter',
      'Image to LaTeX converter',
      'Free LaTeX equation generator',
      '60+ LaTeX templates: resume, CV, thesis, beamer presentation, homework, poster, obituary, interactive flashcards, business plan, business report, memo, manuscript, and more',
      'Live PDF preview and editor',
      'Free download with ready-to-use code',
      'Citation generator',
      'TikZ generator',
    ],
  };

  return (
    <html lang={toLanguageTag(locale)}>
      <head>
        {/* Mediavine ad script: must be in the server-rendered <head> so their verifier finds it. */}
        <script
          type="text/javascript"
          async
          data-noptimize="1"
          data-cfasync="false"
          src="//scripts.scriptwrapper.com/tags/36c60625-a8d7-481a-8350-4b90d74d08d9.js"
        />
      </head>
      <body className={satoshi.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <PostHogProvider>
            <ClientBootstrap />
            <Header />
            {children}
            <Footer />
          </PostHogProvider>
          <Analytics />
          <SpeedInsights />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
