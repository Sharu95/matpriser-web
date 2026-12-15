export const LANGS = ["nb", "en"] as const;
export type Lang = (typeof LANGS)[number];

export type PageKey = "home" | "help" | "privacy";

const ROUTES: Record<Lang, Record<PageKey, string>> = {
  nb: { home: "/", help: "/hjelp/", privacy: "/personvern/" },
  en: { home: "/en/", help: "/en/help/", privacy: "/en/privacy/" },
};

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
      title: "Matpriser – se hva maten faktisk koster",
      description:
        "Matpriser-appen gjør dagligvarehandelen enklere. Se priser, historiske priser, følg favoritter og oppdater priser med vår automatiske prisskanner, raskt og enkelt.",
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
      lead: "Søk, sammenlign og bidra – Matpriser samler priser, produktinfo og tilbud på ett sted.",
      items: {
        hunter: {
          title: "Prisjeger-modus",
          body: "Gå full prisjeger i butikken: ta bilde av prislappen eller strekkoden, og last opp prisene når du er ferdig.",
        },
        receipt: {
          title: "Kvitteringsskanner",
          body: "Skann kvitteringen etter handleturen. Appen kjenner igjen produktene og registrerer prisene for deg.",
        },
        history: {
          title: "Prisutvikling",
          body: "Se hvordan prisen har endret seg over tid, og hvor varen er billigst akkurat nå.",
        },
        lists: {
          title: "Handlelister",
          body: "Planlegg handleturen og se hva listen koster i hver butikk.",
        },
        offers: {
          title: "Tilbudsaviser",
          body: "Alle tilbudsavisene samlet, med tilbud som passer for deg.",
        },
        search: {
          title: "Søk og skann",
          body: "Finn produkter blant over 40 000 varer – søk på navn og merke, eller skann strekkoden.",
        },
        favorites: {
          title: "Favoritter",
          body: "Rask tilgang til favorittene dine: produktinfo, næringsinnhold, ingredienser og pris.",
        },
      },
    },
    community: {
      eyebrow: "Slik får vi prisene",
      title: "Automatisk innhenting – og et fellesskap av prisjegere.",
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
      support: "Hjelp",
      contact: "Kontakt",
    },
    notFound: {
      title: "Siden finnes ikke.",
      metaTitle: "404 – Siden finnes ikke – Matpriser",
      body: "Lenken kan være feil, eller siden er flyttet.",
      cta: "Til forsiden",
    },
  },
  en: {
    meta: {
      title: "Matpriser – see what groceries really cost",
      description:
        "The Matpriser app makes grocery shopping in Norway easier. See prices and price history, follow favourites and update prices with our automatic price scanner.",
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
      lead: "Search, compare and contribute – Matpriser brings prices, product info and offers together in one place.",
      items: {
        hunter: {
          title: "Price hunter mode",
          body: "Go full price hunter in store: snap the price tag or the barcode, then upload all prices when you are done.",
        },
        receipt: {
          title: "Receipt scanner",
          body: "Scan your receipt after shopping. The app recognises the products and registers the prices for you.",
        },
        history: {
          title: "Price history",
          body: "See how a price has changed over time, and where it is cheapest right now.",
        },
        lists: {
          title: "Shopping lists",
          body: "Plan your trip and see what your list costs in each store.",
        },
        offers: {
          title: "Weekly flyers",
          body: "All the store flyers in one place, with offers that fit you.",
        },
        search: {
          title: "Search and scan",
          body: "Find products among more than 40,000 items – search by name and brand, or scan the barcode.",
        },
        favorites: {
          title: "Favourites",
          body: "Quick access to your favourites: product info, nutrition, ingredients and price.",
        },
      },
    },
    community: {
      eyebrow: "Where prices come from",
      title: "Automatic collection – and a community of price hunters.",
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
      support: "Help",
      contact: "Contact",
    },
    notFound: {
      title: "This page does not exist.",
      metaTitle: "404 – Page not found – Matpriser",
      body: "The link may be wrong, or the page has moved.",
      cta: "Go to the front page",
    },
  },
} as const;
