import { LINKS, route, ui, withBase, type Lang } from "@/i18n";
import type { FaqBlock, FaqItem } from "@/i18n/faq";

// Organization is language-neutral; WebSite and MobileApplication get one entity per language
// so the nb and en pages don't merge conflicting descriptions under one @id.
const entityId = (site: URL, name: string) => `${new URL(withBase("/"), site).href}#${name}`;

export const organizationId = (site: URL) => entityId(site, "organization");
export const appId = (site: URL, lang: Lang) => entityId(site, `app-${lang}`);
const websiteId = (site: URL, lang: Lang) => entityId(site, `website-${lang}`);

export const faqAnswerText = (blocks: FaqBlock[]) =>
  blocks.map((block) => (typeof block === "string" ? block : block.list.join(" "))).join(" ");

export const faqPage = (items: FaqItem[], id?: string) => ({
  "@type": "FAQPage",
  ...(id && { "@id": id }),
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item.answer) },
  })),
});

export function organization(site: URL) {
  return {
    "@type": "Organization",
    "@id": organizationId(site),
    name: "Matpriser",
    url: new URL(withBase("/"), site).href,
    logo: new URL(withBase("/apple-touch-icon.png"), site).href,
    email: LINKS.email,
    sameAs: [LINKS.instagram, LINKS.appStore, LINKS.googlePlay],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: LINKS.email,
      availableLanguage: ["nb", "en"],
    },
  };
}

export function website(site: URL, lang: Lang) {
  return {
    "@type": "WebSite",
    "@id": websiteId(site, lang),
    name: "Matpriser",
    url: new URL(route(lang, "home"), site).href,
    inLanguage: lang,
    publisher: { "@id": organizationId(site) },
  };
}

export function mobileApp(site: URL, lang: Lang, screenshots: string[]) {
  const t = ui[lang];
  return {
    "@type": "MobileApplication",
    "@id": appId(site, lang),
    name: "Matpriser",
    url: new URL(route(lang, "home"), site).href,
    description: t.meta.description,
    operatingSystem: "iOS, Android",
    applicationCategory: "ShoppingApplication",
    countriesSupported: "NO",
    inLanguage: lang,
    downloadUrl: [LINKS.appStore, LINKS.googlePlay],
    featureList: Object.values(t.features.items).map((item) => `${item.title}: ${item.body}`),
    screenshot: screenshots,
    offers: { "@type": "Offer", price: "0", priceCurrency: "NOK" },
    publisher: { "@id": organizationId(site) },
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
