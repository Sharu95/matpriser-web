import { LINKS, route, ui, type Lang } from "@/i18n";
import { FAQ, type FaqBlock } from "@/i18n/faq";
import { TOPIC_KEYS, TOPICS } from "@/i18n/topics";

// llms.txt (https://llmstxt.org): a markdown summary that AI assistants and agents read to answer
// questions about Matpriser. Generated from the site copy so it never drifts from the pages.

const url = (site: URL, path: string) => new URL(path, site).href;

const blockText = (block: FaqBlock) =>
  typeof block === "string" ? block : block.list.map((item, i) => (block.ordered ? `${i + 1}. ${item}` : `- ${item}`)).join("\n");

const facts = (lang: Lang) => ui[lang].hero.stats.map((s) => `- ${s.value} ${s.label}`).join("\n");

const header = () => `# Matpriser

> ${ui.en.meta.description}

Matpriser (matpriser.io) is a free grocery price app for Norway, on iOS and Android, in Norwegian and English. Prices are collected automatically every day where possible, read from the weekly flyers, and contributed by users who scan receipts and price tags.

${facts("en")}`;

const topicLinks = (site: URL, lang: Lang) =>
  TOPIC_KEYS.map((key) => `- [${TOPICS[lang][key].label}](${url(site, route(lang, key))}): ${TOPICS[lang][key].metaDescription}`).join("\n");

const links = (site: URL, lang: Lang) =>
  [
    `- [${ui[lang].nav.help}](${url(site, route(lang, "help"))})`,
    `- [${ui[lang].nav.privacy}](${url(site, route(lang, "privacy"))})`,
    `- [${ui[lang].nav.press}](${url(site, route(lang, "press"))}): facts, images, logo and press contact`,
    `- [App Store](${LINKS.appStore})`,
    `- [Google Play](${LINKS.googlePlay})`,
    `- [Instagram](${LINKS.instagram})`,
    `- [${LINKS.email}](${LINKS.mailto})`,
  ].join("\n");

export const llmsSummary = (site: URL) => `${header()}

## Features

${topicLinks(site, "en")}

## Funksjoner (norsk)

${topicLinks(site, "nb")}

## Links

${links(site, "en")}

## Optional

- [Full content](${url(site, "/llms-full.txt")}): every feature page and the full FAQ in English and Norwegian.
`;

const topicSections = (site: URL, lang: Lang) =>
  TOPIC_KEYS.map((key) => {
    const topic = TOPICS[lang][key];
    const points = topic.points.map((p) => `- **${p.title}:** ${p.body}`).join("\n");
    return `### ${topic.title}\n\nSource: ${url(site, route(lang, key))}\n\n${topic.lead}\n\n${points}`;
  }).join("\n\n");

const faqSection = (lang: Lang) =>
  FAQ[lang].map((item) => `### ${item.question}\n\n${item.answer.map(blockText).join("\n\n")}`).join("\n\n");

export const llmsFull = (site: URL) => `${header()}

## Features

${topicSections(site, "en")}

## FAQ

Source: ${url(site, route("en", "help"))}

${faqSection("en")}

## Links

${links(site, "en")}

## Funksjoner (norsk)

${ui.nb.meta.description}

${facts("nb")}

${topicSections(site, "nb")}

## Ofte stilte spørsmål (norsk)

Kilde: ${url(site, route("nb", "help"))}

${faqSection("nb")}
`;
