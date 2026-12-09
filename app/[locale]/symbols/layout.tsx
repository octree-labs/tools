"use client";

import { Suspense } from "react";
import Link from "next/link";
import { Link as LocaleLink } from "@/src/i18n/navigation";
import { useRouter, useSearchParams, usePathname, useSelectedLayoutSegments } from "next/navigation";
import { symbolSlugToTranslationKey } from "@/lib/symbol-categories";
import { useTranslations } from 'next-intl';

import { Search } from "lucide-react";
import { GitHubIcon } from "@/components/icons/github";
import { RedditIcon } from "@/components/icons/reddit";
import { DiscordIcon } from "@/components/icons/discord";

const SearchInput = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentQuery = searchParams?.get("q") ?? "";
    const t = useTranslations('symbols');

    const handleSearch = (term: string) => {
        const params = new URLSearchParams(searchParams?.toString());
        if (term) {
            params.set("q", term);
        } else {
            params.delete("q");
        }
        router.replace(`?${params.toString()}`, { scroll: false });
    };

    return (
        <input
            type="text"
            defaultValue={currentQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
            placeholder={t('searchPlaceholder')}
        />
    );
};

function SymbolsLayoutContent({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const t = useTranslations('symbols');
    // Category pages get their own h1 ("Greek Symbols") instead of sharing the
    // generic hub heading across all 37 categories.
    const segments = useSelectedLayoutSegments();
    const segment = segments[0] ?? null;
    const categoryKey = segment ? symbolSlugToTranslationKey[segment] : undefined;
    const categoryTitle = categoryKey && t.has(`categories.${categoryKey}.title`)
        ? t(`categories.${categoryKey}.title`)
        : undefined;
    const heading = categoryKey && t.has(`categories.${categoryKey}.h1`)
        ? t(`categories.${categoryKey}.h1`)
        : categoryTitle ?? t('title');
    const subheading = categoryKey && t.has(`categories.${categoryKey}.description`)
        ? t(`categories.${categoryKey}.description`)
        : t('description');

    // Per-symbol pages (/symbols/<category>/<symbol>) render their own h1 and
    // breadcrumbs, so they only get the page background here.
    if (segments.length > 1) {
        return (
            <div className="min-h-screen bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16">
                    {children}
                </div>
            </div>
        );
    }

    const isCategory = segment !== null;

    return (
        <div className="min-h-screen bg-gray-50">
            <div className={`bg-gradient-to-b from-gray-100 to-gray-50 ${isCategory ? "pt-8 pb-6" : "pt-16 pb-12"}`}>
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {isCategory ? (
                        <nav aria-label="Breadcrumb" className="max-w-3xl mx-auto text-sm text-gray-500 mb-4">
                            <ol className="flex flex-wrap items-center gap-1.5">
                                <li>
                                    <LocaleLink href="/symbols" className="hover:text-gray-900 transition-colors">
                                        {t('title')}
                                    </LocaleLink>
                                </li>
                                <li aria-hidden="true">/</li>
                                <li aria-current="page" className="text-gray-900 font-medium">
                                    {categoryTitle ?? heading}
                                </li>
                            </ol>
                        </nav>
                    ) : (
                        <div className="flex items-center justify-center gap-2 mb-6">
                            <Link
                                href="https://github.com/octree-labs/octree"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Star on GitHub"
                            >
                                <GitHubIcon className="h-5 w-5" />
                            </Link>
                            <Link
                                href="https://www.reddit.com/r/Octree/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Join us on Reddit"
                            >
                                <RedditIcon className="h-5 w-5" />
                            </Link>
                            <Link
                                href="https://discord.gg/hGB7jnxB3m"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Join our Discord"
                            >
                                <DiscordIcon className="h-5 w-5" />
                            </Link>
                        </div>
                    )}

                    <h1 className={`${isCategory ? "text-3xl sm:text-4xl mb-2" : "text-4xl sm:text-5xl mb-4"} font-bold text-gray-900 text-center`}>
                        {heading}
                    </h1>
                    <p className={`${isCategory ? "text-base mb-5" : "text-lg mb-8"} text-gray-600 max-w-2xl mx-auto text-center`}>
                        {subheading}
                    </p>

                    <div className="max-w-xl mx-auto">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <Suspense fallback={<div className="h-[46px] w-full bg-gray-100 rounded-lg animate-pulse" />}>
                                <SearchInput key={pathname} />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                {children}
            </div>
        </div>
    );
}

export default function SymbolsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // No Suspense boundary around the page: an unknown symbol slug calls
    // notFound(), and that only yields a 404 status if it happens before the
    // first byte is streamed. The search box has its own boundary.
    return <SymbolsLayoutContent>{children}</SymbolsLayoutContent>;
}
