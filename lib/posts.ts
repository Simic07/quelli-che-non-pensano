// Dati del feed. L'ordine costruisce l'arco concettuale del progetto:
// dall'"io" individuale (post iniziali, identità distinte) alla "massa"
// indistinta (username, avatar e caption che convergono e si annullano).
// Tutti i testi derivano dalla bozza "Quelli che (non) pensano".

export type PostKind = "self" | "opinion" | "algo" | "sponsor" | "surveillance" | "mass" | "void";

export type Post = {
  id: string;
  handle: string;
  caption: string;
  hashtags: string[];
  sound: string;
  likes: string;
  comments: string;
  shares: string;
  saves: string;
  /** Parola/frase ripetuta come tipografia di sfondo: il "linguaggio ripetuto". */
  loopWord: string;
  kind: PostKind;
  /** Sorgente video opzionale in /public/videos. Se assente, sfondo generativo CSS. */
  videoSrc?: string;
  /** true negli ultimi post: l'identità è cancellata. */
  erased?: boolean;
};

export const POSTS: Post[] = [
  {
    id: "p0",
    handle: "@sabi.92",
    caption: "siamo passati da quelli che benpensano a quelli che non pensano",
    hashtags: ["#perte", "#nonpensano"],
    sound: "audio originale · Quelli che (non) pensano",
    likes: "1.204",
    comments: "318",
    shares: "92",
    saves: "47",
    loopWord: "benpensano",
    kind: "self",
  },
  {
    id: "p1",
    handle: "@marti.exe",
    caption: "io penso che siamo liberi 💭✨",
    hashtags: ["#pensierolibero", "#mood", "#fyp"],
    sound: "suono virale · 2,1 mln di video",
    likes: "98.7k",
    comments: "12.4k",
    shares: "8.902",
    saves: "21k",
    loopWord: "liberi",
    kind: "opinion",
  },
  {
    id: "p2",
    handle: "@user_4471",
    caption: "oh algoritmo che sei nei server, manda il mio pezzo in tendenza 🙏",
    hashtags: ["#viral", "#tendenze", "#blowthisup"],
    sound: "audio originale · in tendenza",
    likes: "240.1k",
    comments: "33.9k",
    shares: "55.2k",
    saves: "61k",
    loopWord: "tendenza",
    kind: "algo",
  },
  {
    id: "p3",
    handle: "@brand_di_me",
    caption: "non avrai altro brand al di fuori di me",
    hashtags: ["#adv", "#sponsorizzato", "#comprami"],
    sound: "suono sponsorizzato · contenuto promosso",
    likes: "1,2 mln",
    comments: "0",
    shares: "0",
    saves: "0",
    loopWord: "brand",
    kind: "sponsor",
  },
  {
    id: "p4",
    handle: "@quelli.che",
    caption: "il senso è nascosto così bene che non c'è",
    hashtags: ["#deep", "#pensieri", "#aesthetic"],
    sound: "suono virale · 2,1 mln di video",
    likes: "512k",
    comments: "44.1k",
    shares: "70.3k",
    saves: "88k",
    loopWord: "senso",
    kind: "opinion",
  },
  {
    id: "p5",
    handle: "@informato.male",
    caption: "non sei informato se non leggi il giornale. e se lo leggi, sei informato male",
    hashtags: ["#verità", "#sveglia", "#fyp"],
    sound: "audio originale · ripeti dopo di me",
    likes: "777k",
    comments: "91k",
    shares: "120k",
    saves: "150k",
    loopWord: "informato",
    kind: "opinion",
  },
  {
    id: "p6",
    handle: "@truman.live",
    caption: "tuo figlio è in vetrina da quando è in culla. come Truman 🔴 LIVE",
    hashtags: ["#live", "#sempreonline", "#dataset"],
    sound: "diretta · stai guardando · stai venendo guardato",
    likes: "3,4 mln",
    comments: "204k",
    shares: "388k",
    saves: "410k",
    loopWord: "LIVE",
    kind: "surveillance",
  },
  {
    id: "p7",
    handle: "@quelli",
    caption: "IO PENSO QUELLO CHE PENSI TU",
    hashtags: ["#noi", "#uguali", "#perte"],
    sound: "suono unico · usato da tutti",
    likes: "∞",
    comments: "∞",
    shares: "∞",
    saves: "∞",
    loopWord: "uguale",
    kind: "mass",
  },
  {
    id: "p8",
    handle: "@quelli",
    caption: "IO PENSO QUELLO CHE PENSI TU",
    hashtags: ["#noi", "#uguali", "#perte"],
    sound: "suono unico · usato da tutti",
    likes: "∞",
    comments: "∞",
    shares: "∞",
    saves: "∞",
    loopWord: "uguale",
    kind: "mass",
    erased: true,
  },
  {
    id: "p9",
    handle: "@nessuno",
    caption: "________ ________ ________",
    hashtags: ["#io", "#io", "#io"],
    sound: "nessun suono · l'audio è finito",
    likes: "∞",
    comments: "∞",
    shares: "∞",
    saves: "∞",
    loopWord: "io",
    kind: "void",
    erased: true,
  },
];
