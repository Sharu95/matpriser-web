import type { Lang } from "./index";

export type FaqBlock = string | { list: string[]; ordered?: boolean };

export interface FaqItem {
  id: string;
  question: string;
  answer: FaqBlock[];
}

const nb: FaqItem[] = [
  {
    id: "kom-i-gang",
    question: "Hvordan kommer jeg i gang?",
    answer: [
      "Last ned appen, logg inn med Google eller Apple, og du er i gang!",
      "Vil du bare teste appen, kan du logge inn anonymt for å utforske produkter og se prishistorikk. For å lage handlelister, lagre favoritter eller skanne priser må du logge inn.",
    ],
  },
  {
    id: "skanner",
    question: "Hvordan bruker jeg skanneren for å legge inn priser?",
    answer: [
      "Med den KI-baserte skanneren vår kan du:",
      {
        list: [
          "Søke etter produkter ved å skanne strekkoden.",
          "Legge inn priser på produkter ved å skanne strekkoden.",
          "Legge inn priser ved å ta bilde av prislappen i butikken.",
          "Legge inn priser ved å ta bilde av kvitteringer.",
        ],
      },
      "Prisjeger-modusen gjør at du kan legge til priser fortløpende i butikken, og laste dem opp når du er ferdig – veldig raskt og veldig enkelt!",
    ],
  },
  {
    id: "tilbud",
    question: "Hvordan finner dere relevante tilbud?",
    answer: [
      "Jo mer aktiv du er i appen, jo bedre tilbud får du opp!",
      "Vi bruker blant annet favorittene dine, handlelistene og kvitteringer du har skannet den siste perioden for å finne de relevante tilbudene for deg.",
    ],
  },
  {
    id: "butikker",
    question: "Hvilke butikker har dere oversikt over?",
    answer: [
      "Per i dag har vi oversikt over de fleste store dagligvarekjedene. Du kan se tilbudsaviser og priser for de fleste butikker.",
      "Priser henter vi automatisk hver dag, og fra tilbudsavisene der det lar seg gjøre!",
    ],
  },
  {
    id: "kvitteringsskanner",
    question: "Hvordan fungerer kvitteringsskanneren?",
    answer: [
      "Appen leser produktene på kvitteringen og søker i produktdatabasen vår, slik at du enkelt kan registrere priser. En god skanning sørger for at:",
      {
        ordered: true,
        list: [
          "Navnet på butikken øverst på kvitteringen er med på bildet.",
          "Listen med produkter er med. Det holder med produktene ned til totalsummen – jo nærmere, desto bedre!",
          "Det er nok lys.",
        ],
      },
      "Treffer skanneren dårlig, kan du prøve å zoome, vinkle annerledes eller ta bildet i bedre lys.",
    ],
  },
  {
    id: "prisjeger",
    question: "Hvordan fungerer prisjeger-modus?",
    answer: [
      "Slår du på prisjeger-modus, kan du gå rundt i butikken og registrere priser. Det er to måter å gjøre det på:",
      {
        ordered: true,
        list: [
          "Ta bilde av strekkoden på produktet og legg inn prisen, dersom Matpriser finner produktet i databasen.",
          "Ta bilde av prislappen i butikken. Matpriser prøver å finne prisen og produktet automatisk, så du slipper å gjøre noe. Bommer vi på prisen, kan du rette den med en gang.",
        ],
      },
      "Når du har registrert prisene, laster du dem opp til databasen vår.",
      "Algoritmen for prislapp-skanning forbedrer vi kontinuerlig, så send oss gjerne tilbakemelding på kontakt@matpriser.io!",
    ],
  },
  {
    id: "riktige-priser",
    question: "Hvordan vet jeg om prisene stemmer?",
    answer: [
      "Vi jobber for å vise riktig informasjon. Prisene i appen er registrert av brukere eller hentet automatisk, for eksempel fra tilbudsaviser.",
      "Vi henter priser automatisk der det lar seg gjøre, men de er ikke alltid lett tilgjengelige. Derfor er vi også avhengige av bidrag fra brukerne våre.",
      "En sjelden gang kan det oppstå feil – noen skriver inn feil pris, eller systemene våre har hatt en dårlig dag på jobben. Ser du et feilpriset produkt, meld det gjerne inn til kontakt@matpriser.io.",
    ],
  },
  {
    id: "duplikater",
    question: "Hvorfor finnes det flere produkter som ser like ut?",
    answer: [
      "Noen ganger dukker samme produkt opp flere ganger når du søker.",
      "Det har ofte med logistikk, kampanjer og prissetting hos butikker og produsenter å gjøre: to produkter kan se like ut, men ha ulike strekkoder.",
      "Vi jobber kontinuerlig med å slå sammen slike tilfeller, slik at du bare trenger å forholde deg til ett produkt. Finner du duplikater, meld det gjerne inn til kontakt@matpriser.io!",
    ],
  },
  {
    id: "finner-ikke-produkt",
    question: "Jeg finner ikke produktet jeg leter etter",
    answer: [
      "Med nesten 40 000 produkter i databasen jobber vi hele tiden med å gjøre det lettere å finne fram. For å finne produkter raskt kan du:",
      {
        ordered: true,
        list: ["Skanne strekkoden.", "Søke etter navn og merke, for eksempel «Tine lettmelk» eller «Grilstad salami»."],
      },
      "Noen egne merkevarer (EMV) har vi bevisst ventet med, fordi appen i første omgang fokuserer på produkter som selges i flere kjeder. Vi har likevel planer om å inkludere EMV-er også!",
    ],
  },
];

const en: FaqItem[] = [
  {
    id: "get-started",
    question: "How do I get started?",
    answer: [
      "Download the app, sign in with Google or Apple, and you are ready!",
      "If you just want to try the app, you can sign in anonymously to explore products and see price history. To create shopping lists, save favourites or scan prices, you need to sign in.",
    ],
  },
  {
    id: "scanner",
    question: "How do I use the scanner to add prices?",
    answer: [
      "With our AI-based scanner you can:",
      {
        list: [
          "Search for products by scanning the barcode.",
          "Add prices to products by scanning the barcode.",
          "Add prices by taking a photo of the price tag in store.",
          "Add prices by taking a photo of your receipt.",
        ],
      },
      "Price hunter mode lets you add prices continuously in store and upload them when you are done – very fast and very simple!",
    ],
  },
  {
    id: "offers",
    question: "How do you find relevant offers?",
    answer: [
      "The more active you are in the app, the better the offers you see!",
      "Among other things, we use your favourites, shopping lists and recently scanned receipts to find the offers that are relevant to you.",
    ],
  },
  {
    id: "stores",
    question: "Which stores do you cover?",
    answer: [
      "Today we cover most of the large grocery chains in Norway. You can see flyers and prices for most stores.",
      "We fetch prices automatically every day, and from the flyers wherever possible!",
    ],
  },
  {
    id: "receipt-scanner",
    question: "How does the receipt scanner work?",
    answer: [
      "The app reads the products on the receipt and searches our product database, so you can register prices easily. A good scan makes sure that:",
      {
        ordered: true,
        list: [
          "The store name at the top of the receipt is in the photo.",
          "The list of products is in the photo. The products down to the total are enough – the closer, the better!",
          "There is enough light.",
        ],
      },
      "If the scanner struggles, try zooming, changing the angle or taking the photo in better light.",
    ],
  },
  {
    id: "price-hunter",
    question: "How does price hunter mode work?",
    answer: [
      "With price hunter mode on, you can walk around the store and register prices. There are two ways to do it:",
      {
        ordered: true,
        list: [
          "Take a photo of the product barcode and enter the price, if Matpriser finds the product in our database.",
          "Take a photo of the price tag in store. Matpriser tries to find the price and the product automatically, so you don't have to do anything. If we get the price wrong, you can correct it right away.",
        ],
      },
      "When you have registered the prices, upload them to our database.",
      "We keep improving the price tag scanning, so please send feedback to kontakt@matpriser.io!",
    ],
  },
  {
    id: "accurate-prices",
    question: "How do I know the prices are correct?",
    answer: [
      "We work hard to show correct information. Prices in the app are registered by users or collected automatically, for example from flyers.",
      "We collect prices automatically wherever possible, but they are not always easy to get. That is why we also rely on contributions from our users.",
      "Once in a while there can be errors – someone enters a wrong price, or our systems have had a bad day at work. If you see a wrongly priced product, please report it to kontakt@matpriser.io.",
    ],
  },
  {
    id: "duplicates",
    question: "Why are there several products that look the same?",
    answer: [
      "Sometimes the same product shows up several times when you search.",
      "This is often due to logistics, campaigns and pricing at stores and producers: two products can look the same but have different barcodes.",
      "We keep merging such cases so you only have to deal with one product. If you find duplicates, please report them to kontakt@matpriser.io!",
    ],
  },
  {
    id: "product-not-found",
    question: "I can't find the product I'm looking for",
    answer: [
      "With almost 40,000 products in our database, we keep working to make finding things easier. To find products quickly you can:",
      {
        ordered: true,
        list: ["Scan the barcode.", "Search by name and brand, for example “Tine lettmelk” or “Grilstad salami”."],
      },
      "We have deliberately held back some private-label brands, because the app first focuses on products sold across several chains. We do plan to include private labels too!",
    ],
  },
];

export const FAQ: Record<Lang, FaqItem[]> = { nb, en };
