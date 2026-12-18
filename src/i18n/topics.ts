import type { Lang } from "./index";
import type { FaqItem } from "./faq";

export const TOPIC_KEYS = ["compare", "list", "flyers", "loyalty", "receipts"] as const;
export type TopicKey = (typeof TOPIC_KEYS)[number];

export interface Topic {
  /** Short label for links (footer, related topics). */
  label: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  screenAlt: string;
  points: { title: string; body: string }[];
  faq: FaqItem[];
}

const CHAINS_NB = "KIWI, REMA 1000, Coop Extra, Coop Prix, Coop Obs, MENY, SPAR, Joker, Bunnpris og Oda";
const CHAINS_EN = "KIWI, REMA 1000, Coop Extra, Coop Prix, Coop Obs, MENY, SPAR, Joker, Bunnpris and Oda";

const nb: Record<TopicKey, Topic> = {
  compare: {
    label: "Sammenlign matpriser",
    metaTitle: "Sammenlign matpriser – se hvor det er billigst | Matpriser",
    metaDescription:
      "Sammenlign priser på over 40 000 dagligvarer hos KIWI, REMA 1000, Coop, MENY og SPAR. Se prishistorikk og hvor varen er billigst nå.",
    eyebrow: "Prissammenligning",
    title: "Sammenlign matpriser på tvers av butikkene.",
    lead: "Søk opp en vare eller skann strekkoden, og se hva den koster i hver butikk – og hvordan prisen har endret seg over tid.",
    screenAlt: "Produktside i Matpriser som viser prisen på Melkesjokolade i flere butikker",
    points: [
      { title: "Over 40 000 varer", body: "Søk på navn og merke, eller skann strekkoden rett i butikken." },
      { title: "Pris per butikk", body: `Se prisene side om side hos de største kjedene, blant annet ${CHAINS_NB}.` },
      { title: "Prishistorikk", body: "Se hvordan prisen har utviklet seg, og om tilbudet faktisk er et godt kjøp." },
    ],
    faq: [
      {
        id: "hvor-kommer-prisene-fra",
        question: "Hvor kommer prisene fra?",
        answer: [
          "Vi henter priser automatisk hver dag der det lar seg gjøre, og leser tilbud og kampanjepriser fra tilbudsavisene. Resten fylles inn av brukere som skanner kvitteringer og prislapper.",
        ],
      },
      {
        id: "hvilke-butikker",
        question: "Hvilke butikker kan jeg sammenligne?",
        answer: [`De fleste store dagligvarekjedene i Norge, blant annet ${CHAINS_NB}.`],
      },
      {
        id: "koster-appen-noe",
        question: "Koster Matpriser noe?",
        answer: ["Nei. Matpriser er gratis på iOS og Android."],
      },
    ],
  },
  list: {
    label: "Handleliste",
    metaTitle: "Handleliste-app som finner billigste butikk | Matpriser",
    metaDescription:
      "Se hva handlelisten koster i hver butikk, og hvor mye du sparer ved å fordele handelen på flere butikker. Gratis for iOS og Android.",
    eyebrow: "Handleliste",
    title: "Se hvor handlelisten din blir billigst.",
    lead: "Legg varene i handlelisten, så regner Matpriser ut hva den koster i hver butikk – og hvor mye du sparer ved å fordele handelen.",
    screenAlt: "Handlelisteoversikt i Matpriser med totalpris per butikk og besparelse ved å fordele på butikker",
    points: [
      { title: "Totalpris per butikk", body: "Se hva hele handlelisten koster om du handler alt på ett sted." },
      { title: "Fordelt på butikker", body: "Se den billigste kombinasjonen blant butikkene du har valgt, og hvor mye du sparer." },
      { title: "Raskt å fylle", body: "Legg til varer ved å søke på navn og merke, eller skann strekkoden." },
    ],
    faq: [
      {
        id: "totalpris",
        question: "Hvordan regnes totalprisen ut?",
        answer: [
          "Matpriser legger sammen prisene på varene i handlelisten for hver butikk, og viser butikkene der de fleste varene i listen har pris.",
        ],
      },
      {
        id: "fordelt-pa-butikker",
        question: "Hva betyr «fordelt på butikker»?",
        answer: [
          "Matpriser velger den billigste butikken for hver vare blant butikkene du har valgt, og viser hvor mye du sparer sammenlignet med å handle alt på ett sted.",
        ],
      },
      {
        id: "logge-inn",
        question: "Må jeg logge inn for å lage handlelister?",
        answer: ["Ja. Du logger inn med Apple eller Google. Vil du bare teste appen, kan du logge inn anonymt og se priser først."],
      },
    ],
  },
  flyers: {
    label: "Tilbudsaviser",
    metaTitle: "Ukens tilbudsaviser fra KIWI, REMA, Coop og MENY | Matpriser",
    metaDescription:
      "Ukens tilbudsaviser fra de største dagligvarekjedene samlet i én app, med tilbudene som passer deg. Gratis for iOS og Android.",
    eyebrow: "Tilbudsaviser",
    title: "Alle ukens tilbud, samlet på ett sted.",
    lead: "Se tilbudsavisene fra de største kjedene i én app, og få opp tilbudene som passer det du faktisk handler.",
    screenAlt: "Tilbudssiden i Matpriser med tilbudsaviser fra flere kjeder",
    points: [
      { title: "Tilbudsaviser fra kjedene", body: "Tilbudsavisene fra de fleste store dagligvarekjedene, samlet i appen." },
      {
        title: "Tilbud som passer deg",
        body: "Matpriser bruker favorittene, handlelistene og kvitteringene dine til å finne de relevante tilbudene.",
      },
      { title: "Er tilbudet godt?", body: "Sammenlign tilbudsprisen med prishistorikken og prisen i andre butikker." },
    ],
    faq: [
      {
        id: "relevante-tilbud",
        question: "Hvorfor ser jeg akkurat disse tilbudene?",
        answer: [
          "Tilbudene tilpasses det du faktisk handler: favorittene, handlelistene og kvitteringene dine. Jo mer du bruker appen, jo mer treffsikre blir de.",
        ],
      },
      {
        id: "tilbudspriser",
        question: "Blir tilbudene lagt inn som priser?",
        answer: ["Ja. Tilbud og kampanjepriser leses ut av tilbudsavisene der det lar seg gjøre, og vises som priser i appen."],
      },
    ],
  },
  loyalty: {
    label: "Trumf, Rema og Coop",
    metaTitle: "Koble til Trumf, Rema og Coop | Matpriser",
    metaDescription:
      "Koble Matpriser til Trumf, Rema og Coop, så hentes kjøpene dine automatisk – uten å skanne kvitteringer. Gratis for iOS og Android.",
    eyebrow: "Trumf, Rema og Coop",
    title: "Koble til, så hentes kjøpene dine automatisk.",
    lead: "Koble Matpriser til fordelsprogrammene dine hos Trumf, Rema og Coop. Kjøpene hentes automatisk – uten at du skanner en eneste kvittering.",
    screenAlt: "Hjem-skjermen i Matpriser med knapper for å koble til Trumf, Rema og Coop",
    points: [
      { title: "Tre fordelsprogrammer", body: "Koble til Trumf, Rema og Coop direkte fra hjem-skjermen i appen." },
      { title: "Automatisk innhenting", body: "Kjøpene dine hentes automatisk, så du slipper å skanne kvitteringen." },
      { title: "Innsikt i handlingen", body: "Se hva du har handlet den siste uken, rett på hjem-skjermen." },
    ],
    faq: [
      {
        id: "hvilke-fordelsprogram",
        question: "Hvilke fordelsprogrammer kan jeg koble til?",
        answer: [
          "Trumf (blant annet KIWI, MENY, SPAR og Joker), Rema (REMA 1000) og Coop (blant annet Coop Extra, Coop Prix og Coop Obs).",
        ],
      },
      {
        id: "uten-fordelsprogram",
        question: "Hva om jeg handler et sted uten fordelsprogram?",
        answer: ["Da skanner du kvitteringen med kvitteringsskanneren i appen, så registreres prisene likevel."],
      },
    ],
  },
  receipts: {
    label: "Kvitteringsskanner",
    metaTitle: "Kvitteringsskanner og prisjeger-modus | Matpriser",
    metaDescription:
      "Skann kvitteringen eller ta bilde av prislappen, så registrerer Matpriser prisene for deg. KI-basert skanner for dagligvarer.",
    eyebrow: "Kvitteringsskanner",
    title: "Skann kvitteringen. Prisene legges inn for deg.",
    lead: "Den KI-baserte skanneren leser produktene på kvitteringen og finner dem i produktdatabasen, så prisene registreres for deg.",
    screenAlt: "Skannet kvittering fra KIWI i Matpriser med produkter og priser",
    points: [
      { title: "Kvitteringsskanner", body: "Ta bilde av kvitteringen, så kjenner appen igjen produktene og prisene." },
      { title: "Prisjeger-modus", body: "Ta bilde av prislappen eller strekkoden i butikken, og last opp prisene når du er ferdig." },
      { title: "Bedre priser for alle", body: "Prisene du registrerer gjør prisene i appen mer oppdaterte for alle brukere." },
    ],
    faq: [
      {
        id: "god-skanning",
        question: "Hvordan får jeg en god skanning av kvitteringen?",
        answer: [
          "Få med navnet på butikken øverst og listen med produkter ned til totalsummen, og sørg for nok lys. Treffer skanneren dårlig, kan du zoome, vinkle annerledes eller ta bildet i bedre lys.",
        ],
      },
      {
        id: "prisjeger-modus",
        question: "Hvordan fungerer prisjeger-modus?",
        answer: [
          "Slå på prisjeger-modus og gå rundt i butikken. Ta bilde av strekkoden og legg inn prisen, eller ta bilde av prislappen, så finner Matpriser pris og produkt automatisk. Når du er ferdig, laster du opp prisene.",
        ],
      },
    ],
  },
};

const en: Record<TopicKey, Topic> = {
  compare: {
    label: "Compare grocery prices",
    metaTitle: "Compare grocery prices in Norway | Matpriser",
    metaDescription:
      "Compare prices on more than 40,000 groceries at KIWI, REMA 1000, Coop, MENY and SPAR. See price history and where it is cheapest now.",
    eyebrow: "Price comparison",
    title: "Compare grocery prices across stores.",
    lead: "Search for a product or scan the barcode, and see what it costs in each store – and how the price has changed over time.",
    screenAlt: "Matpriser product page comparing the price of milk chocolate across stores",
    points: [
      { title: "Over 40,000 products", body: "Search by name and brand, or scan the barcode right in the store." },
      { title: "Price per store", body: `See prices side by side at the largest chains, including ${CHAINS_EN}.` },
      { title: "Price history", body: "See how the price has developed, and whether an offer is actually a good deal." },
    ],
    faq: [
      {
        id: "where-prices-come-from",
        question: "Where do the prices come from?",
        answer: [
          "We fetch prices automatically every day wherever possible and read offers and campaign prices from the weekly flyers. The rest comes from users who scan receipts and price tags.",
        ],
      },
      {
        id: "which-stores",
        question: "Which stores can I compare?",
        answer: [`Most of the large grocery chains in Norway, including ${CHAINS_EN}.`],
      },
      {
        id: "is-it-free",
        question: "Does Matpriser cost anything?",
        answer: ["No. Matpriser is free on iOS and Android."],
      },
    ],
  },
  list: {
    label: "Shopping list",
    metaTitle: "Shopping list app that finds the cheapest store | Matpriser",
    metaDescription:
      "See what your shopping list costs in each store, and how much you save by splitting it across stores. Free for iOS and Android.",
    eyebrow: "Shopping list",
    title: "See where your shopping list is cheapest.",
    lead: "Add items to your list, and Matpriser works out what it costs in each store – and how much you save by splitting it.",
    screenAlt: "Matpriser shopping list overview with the total per store and savings from splitting across stores",
    points: [
      { title: "Total per store", body: "See what the whole list costs if you buy everything in one place." },
      { title: "Split across stores", body: "See the cheapest combination among the stores you have chosen, and how much you save." },
      { title: "Quick to fill", body: "Add items by searching for name and brand, or scan the barcode." },
    ],
    faq: [
      {
        id: "total-price",
        question: "How is the total calculated?",
        answer: [
          "Matpriser adds up the prices of the items on your list for each store, and shows the stores where most items on the list have a price.",
        ],
      },
      {
        id: "split-across-stores",
        question: "What does “split across stores” mean?",
        answer: [
          "Matpriser picks the cheapest store for each item among the stores you have chosen, and shows how much you save compared with buying everything in one place.",
        ],
      },
      {
        id: "sign-in",
        question: "Do I need to sign in to make shopping lists?",
        answer: ["Yes. You sign in with Apple or Google. To just try the app, you can sign in anonymously and browse prices first."],
      },
    ],
  },
  flyers: {
    label: "Weekly flyers",
    metaTitle: "Weekly grocery flyers: KIWI, REMA, Coop, MENY | Matpriser",
    metaDescription:
      "This week's flyers from the largest grocery chains in one app, with the offers that fit you. Free for iOS and Android.",
    eyebrow: "Weekly flyers",
    title: "Every offer this week, in one place.",
    lead: "See the flyers from the largest chains in one app, and get the offers that match what you actually buy.",
    screenAlt: "Matpriser offers page with flyers from several chains",
    points: [
      { title: "Flyers from the chains", body: "The flyers from most of the large grocery chains, collected in the app." },
      { title: "Offers that fit you", body: "Matpriser uses your favourites, shopping lists and receipts to find the relevant offers." },
      { title: "Is it a good deal?", body: "Compare the offer price with the price history and the price in other stores." },
    ],
    faq: [
      {
        id: "relevant-offers",
        question: "Why do I see these particular offers?",
        answer: [
          "Offers are matched to what you actually buy: your favourites, shopping lists and receipts. The more you use the app, the better they fit.",
        ],
      },
      {
        id: "offer-prices",
        question: "Are offers added as prices?",
        answer: ["Yes. Offers and campaign prices are read from the flyers wherever possible and shown as prices in the app."],
      },
    ],
  },
  loyalty: {
    label: "Trumf, Rema and Coop",
    metaTitle: "Connect Trumf, Rema and Coop | Matpriser",
    metaDescription:
      "Connect Matpriser to Trumf, Rema and Coop and your purchases sync automatically – no receipts to scan. Free for iOS and Android.",
    eyebrow: "Trumf, Rema and Coop",
    title: "Connect, and your purchases sync automatically.",
    lead: "Connect Matpriser to your Trumf, Rema and Coop loyalty programmes. Your purchases are fetched automatically – without scanning a single receipt.",
    screenAlt: "Matpriser home screen with buttons to connect Trumf, Rema and Coop",
    points: [
      { title: "Three loyalty programmes", body: "Connect Trumf, Rema and Coop right from the home screen in the app." },
      { title: "Automatic sync", body: "Your purchases are fetched automatically, so you don't have to scan the receipt." },
      { title: "Insight into your shopping", body: "See what you bought in the last week, right on the home screen." },
    ],
    faq: [
      {
        id: "which-programmes",
        question: "Which loyalty programmes can I connect?",
        answer: [
          "Trumf (including KIWI, MENY, SPAR and Joker), Rema (REMA 1000) and Coop (including Coop Extra, Coop Prix and Coop Obs).",
        ],
      },
      {
        id: "no-programme",
        question: "What if I shop somewhere without a loyalty programme?",
        answer: ["Then you scan the receipt with the receipt scanner in the app, and the prices are registered anyway."],
      },
    ],
  },
  receipts: {
    label: "Receipt scanner",
    metaTitle: "Receipt scanner and price hunter mode | Matpriser",
    metaDescription:
      "Scan your receipt or snap the price tag, and Matpriser registers the prices for you. An AI-powered scanner for groceries.",
    eyebrow: "Receipt scanner",
    title: "Scan the receipt. The prices are added for you.",
    lead: "The AI-powered scanner reads the products on your receipt and finds them in the product database, so the prices are registered for you.",
    screenAlt: "Scanned KIWI receipt in Matpriser with products and prices",
    points: [
      { title: "Receipt scanner", body: "Take a photo of the receipt, and the app recognises the products and prices." },
      { title: "Price hunter mode", body: "Snap the price tag or barcode in the store, and upload the prices when you are done." },
      { title: "Better prices for everyone", body: "The prices you register keep the prices in the app up to date for all users." },
    ],
    faq: [
      {
        id: "good-scan",
        question: "How do I get a good receipt scan?",
        answer: [
          "Include the store name at the top and the list of products down to the total, and make sure there is enough light. If the scan misses, try zooming, changing the angle or better light.",
        ],
      },
      {
        id: "price-hunter-mode",
        question: "How does price hunter mode work?",
        answer: [
          "Turn on price hunter mode and walk around the store. Snap the barcode and enter the price, or snap the price tag and Matpriser finds the price and product automatically. Upload the prices when you are done.",
        ],
      },
    ],
  },
};

export const TOPICS: Record<Lang, Record<TopicKey, Topic>> = { nb, en };
