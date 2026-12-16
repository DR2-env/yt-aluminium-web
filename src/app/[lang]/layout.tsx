import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { Inter_Tight, JetBrains_Mono, Noto_Sans_Arabic, Noto_Sans_KR, Noto_Sans_SC } from "next/font/google";
import "../globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { LanguageSuggest } from "@/components/layout/LanguageSuggest";
import { ClosureNotice } from "@/components/layout/ClosureNotice";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { HolidayNotice } from "@/components/layout/HolidayNotice";
import type { LayoutStrings } from "@/components/layout/types";
import { LOCALES, LOCALE_META, getDictionary, isLocale, localePath, type Locale } from "@/i18n";
import { alternatesFor } from "@/i18n/metadata";
import { SITE } from "@/lib/site";
import { QUOTE_ENABLED } from "@/lib/features";
import { businessJsonLd, jsonLdString } from "@/lib/schema";

const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["200", "300", "400", "500", "600"] });
const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400", "500"] });
// Script fonts are only applied (and so only downloaded) on their own language.
const notoSC = Noto_Sans_SC({ variable: "--font-locale", weight: ["400", "500", "600", "700"], preload: false });
const notoKR = Noto_Sans_KR({ variable: "--font-locale", weight: ["400", "500", "600", "700"], preload: false });
const notoAR = Noto_Sans_Arabic({ variable: "--font-locale", subsets: ["arabic"], weight: ["400", "500", "600", "700"], preload: false });
const LOCALE_FONT: Partial<Record<Locale, string>> = { zh: notoSC.variable, ko: notoKR.variable, ar: notoAR.variable };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: d.meta.title, template: "%s | YT Aluminium" },
    description: d.meta.description,
    alternates: alternatesFor(lang, "/"),
    openGraph: { type: "website", siteName: SITE.name, locale: LOCALE_META[lang].ogLocale, images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.name }] },
    twitter: { card: "summary_large_image" },
    // Search Console and Bing Webmaster Tools ownership checks; set the env vars in Vercel.
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f6f7fb",
  colorScheme: "light",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = (path: string) => localePath(lang, path);
  const strings: LayoutStrings = {
    lang,
    home: p("/"),
    nav: [
      { href: p("/"), label: d.nav.home, match: "/" },
      { href: p("/products"), label: d.nav.products, match: "/products" },
      { href: p("/finishes"), label: d.nav.finishes, match: "/finishes" },
      { href: p("/about"), label: d.nav.about, match: "/about" },
      { href: p("/faq"), label: d.footer.faq, match: "/faq" },
      { href: p("/contact"), label: d.nav.contact, match: "/contact" },
    ],
    quote: QUOTE_ENABLED ? { href: p("/quote"), label: d.nav.quoteCta } : null,
    directions: d.home.directions,
    menu: { open: d.nav.openMenu, close: d.nav.closeMenu, language: d.nav.language },
    call: d.nav.call,
    whatsapp: d.nav.whatsapp,
    hours: d.site.hours,
    address: `${SITE.address.street}, ${SITE.address.suburb}`,
  };

  return (
    <html lang={LOCALE_META[lang].htmlLang} dir={LOCALE_META[lang].dir} className={`${interTight.variable} ${jetbrainsMono.variable} ${LOCALE_FONT[lang] ?? ""}`}>
      <body className="min-h-dvh antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded focus:bg-surface focus:px-4 focus:py-2">
          {d.nav.skip}
        </a>
        <LanguageSuggest lang={lang} texts={Object.fromEntries(LOCALES.map((l) => [l, getDictionary(l).suggest.text])) as Record<Locale, string>} />
        <ClosureNotice lang={lang} />
        <SiteHeader s={strings} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(businessJsonLd(d.meta.description)) }} />
        <main id="main">
          <HolidayNotice h={d.holiday} />
          {children}
        </main>
        <SiteFooter lang={lang} />
        <MobileActionBar s={strings} />
        <ScrollReveal />
        <Analytics />
      </body>
    </html>
  );
}
