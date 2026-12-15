import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalPage, type LegalSection } from "@/components/layout/LegalPage";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { alternatesFor } from "@/i18n/metadata";
import { SITE, fullAddress } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/terms">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: getDictionary(lang).termsPage.title,
    description: "The terms for using the YT Aluminium website, including what its product pictures, drawings, sizes and colours can be relied on for.",
    alternates: alternatesFor(lang, "/terms"),
  };
}

// Terms for using the website only, not terms of sale. Have a lawyer review changes.
const UPDATED = "16 December 2026";

export default async function TermsPage({ params }: PageProps<"/[lang]/terms">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDictionary(lang);
  const contact = `${SITE.mobile}, ${SITE.phone} or ${SITE.email}`;

  const sections: LegalSection[] = [
    [
      "About these terms",
      [
        `This website is run by ${SITE.legalName} (ABN ${SITE.abn}), trading as ${SITE.name}, ${fullAddress}. By using it you agree to these terms. They cover the website only. They are not the terms on which we sell goods.`,
      ],
    ],
    [
      "Product information is a guide",
      [
        "Pictures, 3D models, animations, cross section drawings, sizes and colours are there to help you identify products. They are not engineering or fabrication drawings, and colours look different from screen to screen.",
        "Before you order, cut or build, confirm sizes, profiles, finishes and compatibility with us, and ask for a sample where colour or fit matters.",
        "You or your installer are responsible for making sure a product suits the job and meets the building codes and standards that apply to it.",
      ],
    ],
    [
      "Prices, stock and orders",
      [
        "The website does not show prices and does not accept orders. Products, packs and availability can change without notice. A price or order is only agreed when we confirm it with you.",
      ],
    ],
    [
      "Our content",
      [
        "The text, pictures, drawings, 3D models and logo on this website belong to us or are used with permission. You may view them and print them to order from us or to plan a job using our products. Do not copy or reuse them for any other purpose without our written permission.",
      ],
    ],
    [
      "Links and other services",
      [
        "The website links to services run by others, such as Google Maps and WhatsApp. We are not responsible for their content or how they work.",
      ],
    ],
    [
      "Our liability",
      [
        "We try to keep this website accurate and available, but we do not promise that it is free of errors or always online. To the extent the law allows, we are not liable for loss caused by relying on the website without confirming the details with us.",
        "Nothing in these terms excludes or limits any right or guarantee you have under the Australian Consumer Law or any other law that cannot be excluded.",
      ],
    ],
    [
      "Privacy",
      [
        <>
          Our <Link href={localePath(lang, "/privacy")}>privacy policy</Link> explains how we handle personal information.
        </>,
      ],
    ],
    ["Law that applies", ["These terms are governed by the law of New South Wales, Australia."]],
    ["Changes and questions", [`We may update these terms; the date at the top shows the last change. Questions: ${contact}.`]],
  ];

  return <LegalPage title={d.termsPage.title} englishNote={d.termsPage.englishNote} updated={UPDATED} sections={sections} />;
}
