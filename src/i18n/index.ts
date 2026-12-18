import type { TopicKey } from "./topics";

export const LANGS = ["nb", "en"] as const;
export type Lang = (typeof LANGS)[number];

export type PageKey = "home" | "help" | "privacy" | "press" | TopicKey;

const ROUTES: Record<Lang, Record<PageKey, string>> = {
  nb: {
    home: "/",
    help: "/hjelp/",
    privacy: "/personvern/",
    press: "/presse/",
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
    press: "/en/press/",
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
      pressTitle: "Presse – Matpriser",
      pressDescription: "Fakta, bilder, logo og kontakt for journalister som skriver om Matpriser, den gratis appen for dagligvarepriser.",
    },
    nav: {
      features: "Funksjoner",
      help: "Hjelp",
      privacy: "Personvern",
      press: "Presse",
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
    press: {
      eyebrow: "Presse",
      title: "Alt du trenger for å skrive om Matpriser.",
      lead: "Fakta, bilder, logo og ferdig tekst. Fritt til bruk i redaksjonell omtale.",
      ctaAssets: "Last ned presseressurser",
      ctaContact: "Kontakt presse",
      aboutTitle: "Kort om Matpriser",
      about:
        "Matpriser er en gratis app som viser hvor varene dine er billigst. Du lager handlelisten, og appen viser hvilken butikk som er billigst, eller hvordan du sparer mest ved å fordele handelen. Skanner du kvitteringen, ser du hva du kunne spart.",
      factsTitle: "Fakta",
      facts: [
        { label: "Pris", value: "Gratis" },
        { label: "Plattformer", value: "iPhone og Android" },
        { label: "Språk", value: "Norsk og engelsk" },
        { label: "Utviklet av", value: "Sharu Kulam" },
      ],
      featuresTitle: "Dette gjør appen",
      features: [
        "Sammenligner prisen på samme vare mellom butikker og kjeder",
        "Handleliste som viser billigste butikk, eller deler opp handelen",
        "Strekkode- og kvitteringsskanning",
        "Kobler til Trumf, Rema-appen og Coop",
        "Ukens tilbud fra kundeavisene",
        "Næringsinnhold, vitaminer og ingredienser",
      ],
      privacyTitle: "Kvitteringen leses på telefonen",
      privacyLead: "Matpriser bruker ingen sky-KI for å lese kvitteringer.",
      privacyPoints: [
        { title: "Bildet blir på telefonen", body: "Kvitteringer og prislapper leses av telefonen selv, med Apple Vision på iPhone og Google ML Kit på Android. Bildet lastes aldri opp." },
        { title: "Direkte fra kjeden", body: "Kobler du til Trumf, Rema-appen eller Coop, henter telefonen kvitteringene direkte fra kjeden, ikke via Matpriser sine servere." },
        { title: "Bare det som trengs", body: "Det som lagres på kontoen din, er vare, pris og butikk, så du kan se kjøpshistorikken og dele priser med andre brukere." },
      ],
      founderTitle: "Grunnleggeren",
      founderName: "Sharu Kulam",
      founderRole: "Gründer og utvikler av Matpriser",
      founderBio: "Sharu er gründeren av Matpriser og har utviklet appen. Til daglig jobber han som systemkonsulent i Techfolk i Oslo.",
      assetsTitle: "Bilder og logo",
      assetsLead: "Fritt til bruk i redaksjonell omtale av Matpriser. Last ned enkeltvis, eller alt i én fil.",
      downloadAll: "Last ned alt (ZIP)",
      download: "Last ned",
      assets: {
        logo: "Logo",
        icon: "App-ikon",
        portrait: "Portrett av Sharu Kulam",
        header: "Toppbilde",
        overview: "Oversiktsbilde",
        banner: "Banner",
        screen: "Skjermbilde",
        video: "Video av appen",
      },
      boilerplateTitle: "Ferdig tekst",
      boilerplateLead: "Kopier og bruk som faktaboks eller avslutning.",
      boilerplate:
        "Matpriser er en gratis norsk app for iPhone og Android som sammenligner dagligvarepriser på tvers av butikker og kjeder. Brukerne kan planlegge handlelisten, finne billigste butikk, skanne strekkoder og kvitteringer og se næringsinnhold. Kvitteringer leses på telefonen, og bildet lastes aldri opp. Matpriser er grunnlagt og utviklet av Sharu Kulam.",
      copy: "Kopier",
      copied: "Kopiert",
      contactTitle: "Pressekontakt",
      contactBody: "Ta gjerne kontakt på e-post. Demo og intervju stiller jeg gjerne opp på.",
      email: "E-post",
    },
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
      pressTitle: "Press – Matpriser",
      pressDescription: "Facts, images, logo and contact for journalists writing about Matpriser, the free grocery price app for Norway.",
    },
    nav: {
      features: "Features",
      help: "Help",
      privacy: "Privacy",
      press: "Press",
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
    press: {
      eyebrow: "Press",
      title: "Everything you need to write about Matpriser.",
      lead: "Facts, images, logo and ready-made text. Free to use in editorial coverage.",
      ctaAssets: "Download press assets",
      ctaContact: "Press contact",
      aboutTitle: "Matpriser in short",
      about:
        "Matpriser is a free app that shows where your groceries are cheapest. You make the shopping list, and the app shows which store is cheapest, or how to save the most by splitting the shop. Scan the receipt to see what you could have saved.",
      factsTitle: "Facts",
      facts: [
        { label: "Price", value: "Free" },
        { label: "Platforms", value: "iPhone and Android" },
        { label: "Languages", value: "Norwegian and English" },
        { label: "Made by", value: "Sharu Kulam" },
      ],
      featuresTitle: "What the app does",
      features: [
        "Compares the price of the same product across stores and chains",
        "Shopping list that shows the cheapest store, or splits the shop",
        "Barcode and receipt scanning",
        "Connects to Trumf, Rema-appen and Coop",
        "This week's offers from the store flyers",
        "Nutrition, vitamins and ingredients",
      ],
      privacyTitle: "Receipts are read on the phone",
      privacyLead: "Matpriser uses no cloud AI to read receipts.",
      privacyPoints: [
        { title: "The photo stays on the phone", body: "Receipts and price tags are read by the phone itself, with Apple Vision on iPhone and Google ML Kit on Android. The photo is never uploaded." },
        { title: "Straight from the chain", body: "When you connect Trumf, Rema-appen or Coop, the phone fetches the receipts directly from the chain, not through Matpriser's servers." },
        { title: "Only what is needed", body: "Your account stores product, price and store, so you can see your purchase history and share prices with other users." },
      ],
      founderTitle: "The founder",
      founderName: "Sharu Kulam",
      founderRole: "Founder and developer of Matpriser",
      founderBio: "Sharu is the founder of Matpriser and has developed the app. In his day job he works as a systems consultant at Techfolk in Oslo.",
      assetsTitle: "Images and logo",
      assetsLead: "Free to use in editorial coverage of Matpriser. Download one by one, or everything in one file.",
      downloadAll: "Download all (ZIP)",
      download: "Download",
      assets: {
        logo: "Logo",
        icon: "App icon",
        portrait: "Portrait of Sharu Kulam",
        header: "Header image",
        overview: "Overview image",
        banner: "Banner",
        screen: "Screenshot",
        video: "App video",
      },
      boilerplateTitle: "Ready-made text",
      boilerplateLead: "Copy and use as a fact box or closing paragraph.",
      boilerplate:
        "Matpriser is a free Norwegian app for iPhone and Android that compares grocery prices across stores and chains. Users can plan their shopping list, find the cheapest store, scan barcodes and receipts and see nutrition facts. Receipts are read on the phone, and the photo is never uploaded. Matpriser is founded and developed by Sharu Kulam.",
      copy: "Copy",
      copied: "Copied",
      contactTitle: "Press contact",
      contactBody: "Feel free to get in touch by email. I am happy to give a demo or an interview.",
      email: "Email",
    },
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
