import type { TopicKey } from "./topics";

export const LANGS = ["nb", "en"] as const;
export type Lang = (typeof LANGS)[number];

export type PageKey = "home" | "help" | "privacy" | TopicKey;

const ROUTES: Record<Lang, Record<PageKey, string>> = {
  nb: {
    home: "/",
    help: "/hjelp/",
    privacy: "/personvern/",
    compare: "/sammenlign-matpriser/",
    list: "/handleliste/",
    flyers: "/tilbudsaviser/",
    loyalty: "/trumf-rema-coop/",
    receipts: "/kvitteringsskanner/",
  },
  en: {
    home: "/en/",
    help: "/en/help/",
    privacy: "/en/privacy/",
    compare: "/en/compare-grocery-prices/",
    list: "/en/shopping-list/",
    flyers: "/en/weekly-flyers/",
    loyalty: "/en/trumf-rema-coop/",
    receipts: "/en/receipt-scanner/",
  },
};

const LANG_PREFIX = /^\/(en\/)?/;
const TRAILING_SLASH = /\/$/;

/** Path segment of a topic page, for the static paths of the [topic] routes. */
export const routeSlug = (lang: Lang, topic: TopicKey) => ROUTES[lang][topic].replace(LANG_PREFIX, "").replace(TRAILING_SLASH, "");

const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (path: string) => `${BASE}${path}`;

export const route = (lang: Lang, page: PageKey) => withBase(ROUTES[lang][page]);

export const otherLang = (lang: Lang): Lang => (lang === "nb" ? "en" : "nb");

export const switchRoute = (lang: Lang, page: PageKey | null) => route(otherLang(lang), page ?? "home");

export const ANCHORS: Record<Lang, { features: string; download: string }> = {
  nb: { features: "funksjoner", download: "last-ned" },
  en: { features: "features", download: "download" },
};

export const LINKS = {
  appStore: "https://apps.apple.com/no/app/matpriser-raskt-enkelt/id6754206132",
  googlePlay: "https://play.google.com/store/apps/details?id=com.seva.matpriser",
  instagram: "https://instagram.com/matpriser.io",
  email: "kontakt@matpriser.io",
  mailto: "mailto:kontakt@matpriser.io",
} as const;

export const ui = {
  nb: {
    meta: {
      title: "Matpriser – dagligvarepriser, tilbud og handleliste",
      description:
        "Gratisappen for dagligvarer i Norge: sammenlign priser, se ukens tilbud, finn den billigste handlelisten og koble til Trumf, Rema og Coop.",
      helpTitle: "Hjelp og ofte stilte spørsmål – Matpriser",
      helpDescription: "Svar på det folk lurer på om Matpriser: skanneren, prisjeger-modus, tilbud, butikker og priser.",
      privacyTitle: "Personvern – Matpriser",
      privacyDescription: "Hvordan Matpriser samler inn, bruker og beskytter personopplysningene dine.",
    },
    nav: {
      features: "Funksjoner",
      help: "Hjelp",
      privacy: "Personvern",
      download: "Last ned",
      home: "Matpriser, til forsiden",
      main: "Hovedmeny",
      menu: "Meny",
      language: "English",
      skip: "Hopp til innhold",
    },
    badges: { appStore: "Last ned fra App Store", googlePlay: "Last ned på Google Play" },
    hero: {
      eyebrow: "Dagligvarepriser i lomma",
      title: "Se hva maten faktisk koster.",
      lead: "Matpriser gir deg oversikt over dagligvarer og priser på tvers av butikkene – så handleturen blir enklere, og billigere.",
      stats: [
        { value: "40 000+", label: "produkter" },
        { value: "Daglig", label: "oppdaterte priser" },
        { value: "Gratis", label: "på iOS og Android" },
      ],
      chipPrice: { label: "Melkesjokolade", value: "Prissammenligning" },
      chipReceipt: { label: "Kvittering skannet", value: "11 priser lagt inn" },
      alts: {
        product: "Produktside som sammenligner priser på Melkesjokolade i flere butikker",
        search: "Søkeside med kategorier og forslag",
        receipt: "Skannet kvittering fra KIWI",
      },
    },
    stores: { title: "Priser og tilbudsaviser fra de største kjedene", pause: "Pause logoer", play: "Spill av logoer" },
    features: {
      eyebrow: "Funksjoner",
      title: "Alt du trenger for en smartere handletur.",
      chapters: {
        before: "Før handleturen",
        store: "I butikken",
        after: "Etter handleturen",
      },
      items: {
        offers: {
          title: "Tilbudsaviser",
          body: "Alle ukens tilbud, samlet på ett sted.",
        },
        lists: {
          title: "Handleliste",
          body: "Se hvor handlelisten din blir billigst.",
          chip: { label: "Fordelt på butikker", value: "Spar 51 kr" },
        },
        search: {
          title: "Søk og skann",
          body: "Over 40 000 varer. Søk, eller skann strekkoden.",
        },
        history: {
          title: "Prisutvikling",
          body: "Se hvor varen er billigst – nå og over tid.",
        },
        hunter: {
          title: "Prisjeger",
          body: "Ta bilde av prislappen. Last opp når du er ferdig.",
        },
        sync: {
          title: "Trumf, Rema og Coop",
          body: "Koble til, så hentes kjøpene dine automatisk.",
          chip: { label: "Ingen kvittering å skanne", value: "Kjøp hentes automatisk" },
        },
        receipt: {
          title: "Kvitteringsskanner",
          body: "Handlet et annet sted? Skann kvitteringen.",
        },
      },
    },
    community: {
      eyebrow: "Slik får vi prisene",
      title: "Automatisk innhenting – og et fellesskap av bidrag.",
      items: [
        { title: "Hentet daglig", body: "Vi henter priser automatisk hver dag der det lar seg gjøre." },
        { title: "Fra tilbudsavisene", body: "Tilbud og kampanjepriser leses ut av tilbudsavisene." },
        { title: "Fra brukerne", body: "Resten fylles inn av brukere som skanner kvitteringer og prislapper." },
      ],
    },
    steps: {
      eyebrow: "Kom i gang",
      title: "Klar på under ett minutt.",
      items: [
        { title: "Last ned appen", body: "Gratis på App Store og Google Play." },
        { title: "Logg inn", body: "Med Apple eller Google – eller test anonymt først." },
        { title: "Søk, skann og spar", body: "Finn varene dine, legg dem i handlelisten og se hvor det lønner seg å handle." },
      ],
    },
    faqTeaser: { eyebrow: "Spørsmål og svar", title: "Lurer du på noe?", all: "Se alle spørsmål" },
    cta: { title: "Last ned Matpriser nå.", lead: "Gratis for iPhone og Android." },
    help: {
      eyebrow: "Hjelp",
      title: "Hjelp og ofte stilte spørsmål",
      lead: "Finner du ikke svaret du leter etter? Send oss en e-post, så hjelper vi deg.",
      contactTitle: "Fortsatt spørsmål?",
      contactBody: "Tilbakemeldinger, feilpriser og duplikater tar vi gjerne imot.",
      contactCta: "Send e-post",
    },
    privacy: { eyebrow: "Personvern", updated: "Sist oppdatert" },
    footer: {
      nav: "Bunnmeny",
      tagline: "Dagligvarepriser, enkelt.",
      product: "Produkt",
      topics: "Funksjoner",
      support: "Hjelp",
      contact: "Kontakt",
    },
    topic: { faqTitle: "Vanlige spørsmål", ctaTitle: "Last ned Matpriser gratis.", related: "Mer i Matpriser" },
    notFound: {
      title: "Siden finnes ikke.",
      metaTitle: "404 – Siden finnes ikke – Matpriser",
      body: "Lenken kan være feil, eller siden er flyttet.",
      cta: "Til forsiden",
    },
  },
  en: {
    meta: {
      title: "Matpriser – grocery prices, offers and shopping lists",
      description:
        "The free grocery app for Norway: compare prices, see this week's offers, find the cheapest shopping list and connect Trumf, Rema and Coop.",
      helpTitle: "Help and FAQ – Matpriser",
      helpDescription: "Answers about Matpriser: the scanner, price hunter mode, offers, stores and prices.",
      privacyTitle: "Privacy Policy – Matpriser",
      privacyDescription: "How Matpriser collects, uses and protects your personal data.",
    },
    nav: {
      features: "Features",
      help: "Help",
      privacy: "Privacy",
      download: "Download",
      home: "Matpriser, home",
      main: "Main",
      menu: "Menu",
      language: "Norsk",
      skip: "Skip to content",
    },
    badges: { appStore: "Download on the App Store", googlePlay: "Get it on Google Play" },
    hero: {
      eyebrow: "Grocery prices in your pocket",
      title: "See what groceries really cost.",
      lead: "Matpriser gives you an overview of groceries and prices across Norwegian stores – so shopping gets easier, and cheaper.",
      stats: [
        { value: "40,000+", label: "products" },
        { value: "Daily", label: "price updates" },
        { value: "Free", label: "on iOS and Android" },
      ],
      chipPrice: { label: "Milk chocolate", value: "Price comparison" },
      chipReceipt: { label: "Receipt scanned", value: "11 prices added" },
      alts: {
        product: "Product page comparing milk chocolate prices across stores",
        search: "Search page with categories and suggestions",
        receipt: "Scanned KIWI receipt",
      },
    },
    stores: { title: "Prices and flyers from the largest chains", pause: "Pause logos", play: "Play logos" },
    features: {
      eyebrow: "Features",
      title: "Everything you need to shop smarter.",
      chapters: {
        before: "Before you shop",
        store: "In the store",
        after: "After you shop",
      },
      items: {
        offers: {
          title: "Weekly flyers",
          body: "Every offer this week, in one place.",
        },
        lists: {
          title: "Shopping list",
          body: "See where your list is cheapest.",
          chip: { label: "Split across stores", value: "Save 51 kr" },
        },
        search: {
          title: "Search and scan",
          body: "Over 40,000 items. Search, or scan the barcode.",
        },
        history: {
          title: "Price history",
          body: "See where it is cheapest – now and over time.",
        },
        hunter: {
          title: "Price hunter",
          body: "Snap the price tag. Upload when you are done.",
        },
        sync: {
          title: "Trumf, Rema and Coop",
          body: "Connect, and your purchases sync automatically.",
          chip: { label: "No receipt to scan", value: "Purchases sync automatically" },
        },
        receipt: {
          title: "Receipt scanner",
          body: "Shopped somewhere else? Scan the receipt.",
        },
      },
    },
    community: {
      eyebrow: "Where prices come from",
      title: "Automatic collection – and a community of contributions.",
      items: [
        { title: "Collected daily", body: "We fetch prices automatically every day wherever possible." },
        { title: "From the flyers", body: "Offers and campaign prices are read from the weekly flyers." },
        { title: "From users", body: "The rest is filled in by users who scan receipts and price tags." },
      ],
    },
    steps: {
      eyebrow: "Get started",
      title: "Ready in under a minute.",
      items: [
        { title: "Download the app", body: "Free on the App Store and Google Play." },
        { title: "Sign in", body: "With Apple or Google – or try it anonymously first." },
        { title: "Search, scan and save", body: "Find your groceries, add them to a list and see where shopping pays off." },
      ],
    },
    faqTeaser: { eyebrow: "Questions and answers", title: "Wondering about something?", all: "See all questions" },
    cta: { title: "Download Matpriser now.", lead: "Free for iPhone and Android." },
    help: {
      eyebrow: "Help",
      title: "Help and frequently asked questions",
      lead: "Can't find the answer you are looking for? Send us an email and we will help you.",
      contactTitle: "Still have questions?",
      contactBody: "We welcome feedback, wrong prices and duplicate products.",
      contactCta: "Send email",
    },
    privacy: { eyebrow: "Privacy", updated: "Last updated" },
    footer: {
      nav: "Footer",
      tagline: "Grocery prices, made simple.",
      product: "Product",
      topics: "Features",
      support: "Help",
      contact: "Contact",
    },
    topic: { faqTitle: "Common questions", ctaTitle: "Get Matpriser for free.", related: "More in Matpriser" },
    notFound: {
      title: "This page does not exist.",
      metaTitle: "404 – Page not found – Matpriser",
      body: "The link may be wrong, or the page has moved.",
      cta: "Go to the front page",
    },
  },
} as const;
