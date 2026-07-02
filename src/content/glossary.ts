/*
 * Fogalomtár — egyetlen igazságforrás a tételeken átívelő jelölésekhez és
 * kifejezésekhez. A szövegben `[[kulcs]]` vagy `[[kulcs|megjelenített szöveg]]`
 * jelöléssel hivatkozunk rájuk; a RichTextView szaggatott aláhúzású,
 * tooltipes hivatkozásként rendereli őket.
 *
 * - `short`: rövid, egy-két mondatos magyarázat (tooltipben jelenik meg).
 * - `topicId`: ha a fogalmat egy konkrét tétel dolgozza ki, ide az ID kerül;
 *   a tooltip ekkor „Ugrás: N. tétel” linket is mutat.
 * - `anchor`: a céltételen belüli szekció-horgony (alapért. "definiciok").
 */

export interface GlossaryEntry {
  /** Megjelenített, „kanonikus” név (ha nincs egyedi display szöveg). */
  term: string;
  /** Rövid magyarázat a tooltiphez. */
  short: string;
  /** Melyik tétel dolgozza ki (registry id), ha van ilyen. */
  topicId?: string;
  /** Szekció-horgony a céltételen belül. */
  anchor?: string;
}

export const glossary: Record<string, GlossaryEntry> = {
  /* ── Gráf-alapfogalmak (1. tétel) ── */
  graf: {
    term: "gráf",
    short: "Csúcsok (V) és az őket összekötő élek (E) együttese: G = (V, E).",
    topicId: "01",
  },
  "egyszeru-graf": {
    term: "egyszerű gráf",
    short:
      "Véges, nem üres csúcshalmazú gráf hurokél és párhuzamos élek nélkül; az élek a csúcsok kételemű részhalmazai.",
    topicId: "01",
  },
  komplementer: {
    term: "komplementer gráf",
    short:
      "Ugyanazon csúcshalmazon két csúcs pontosan akkor szomszédos, ha G-ben NEM volt az. Csak egyszerű gráfra értelmezett.",
    topicId: "01",
  },
  reszgraf: {
    term: "részgráf",
    short:
      "Csúcsok és élek törlésével kapott gráf (csúcs törlésekor a ráilleszkedő élek is törlődnek).",
    topicId: "01",
  },
  "feszitett-reszgraf": {
    term: "feszített részgráf",
    short:
      "Csak csúcsokat törlünk: az X csúcshalmaz minden olyan G-beli élt megtart, amelynek mindkét végpontja X-ben van.",
    topicId: "01",
  },
  izomorfia: {
    term: "izomorfia",
    short:
      "G ≅ H, ha van élmegőrző bijekció a csúcsaik között. Az azonos fokszámsorozat szükséges, de nem elégséges feltétel.",
    topicId: "01",
  },
  fokszam: {
    term: "fokszám",
    short:
      "d(v): a v csúcsra illeszkedő élek száma (hurokél kétszer számít). Kézfogás-lemma: ∑ d(v) = 2·|E|.",
    topicId: "01",
  },
  elsorozat: {
    term: "élsorozat",
    short: "Csúcsok és élek váltakozó sorozata: P = (v₀, e₁, v₁, …, eₖ, vₖ).",
    topicId: "01",
  },
  seta: {
    term: "séta",
    short: "Olyan élsorozat, amelyben az ÉLek nem ismétlődnek.",
    topicId: "01",
  },
  ut: {
    term: "út",
    short:
      "Olyan élsorozat, amelyben a CSÚCSok nem ismétlődnek (minden út séta is).",
    topicId: "01",
  },
  kor: {
    term: "kör",
    short:
      "Pozitív hosszú, zárt élsorozat: az első és utolsó csúcs azonos, a többi különböző (egyszerű gráfban legalább 3 hosszú).",
    topicId: "01",
  },
  osszefuggo: {
    term: "összefüggő gráf",
    short: "Bármely két csúcsa között vezet út.",
    topicId: "01",
  },
  komponens: {
    term: "(összefüggő) komponens",
    short:
      "Egy v-ből elérhető csúcsok által feszített részgráf. A komponensek felosztják a csúcshalmazt.",
    topicId: "01",
  },
  dijkstra: {
    term: "Dijkstra algoritmusa",
    short:
      "Nemnegatív élsúlyú legrövidebb utak forrásból: mindig a legkisebb becsült távolságú, még nem véglegesített csúcsot zárjuk le, majd relaxálunk.",
    topicId: "01",
  },
  relaxalas: {
    term: "relaxálás",
    short:
      "Az u→v élre: ha táv(u) + w(u,v) < táv(v), akkor táv(v)-t (és az előző-mutatót) frissítjük.",
    topicId: "01",
  },

  /* ── Fák, feszítőfa, BFS (2. tétel) ── */
  fa: {
    term: "fa",
    short: "Összefüggő és körmentes gráf. n csúcsra pontosan n − 1 éle van.",
    topicId: "02",
  },
  level: {
    term: "levél",
    short:
      "1 fokú csúcs. Minden legalább kétcsúcsú fában van legalább két levél.",
    topicId: "02",
  },
  feszitofa: {
    term: "feszítőfa",
    short:
      "G olyan részgráfja, amely fa és minden csúcsot tartalmaz (n − 1 éllel). Pontosan akkor létezik, ha G összefüggő.",
    topicId: "02",
  },
  bfs: {
    term: "szélességi bejárás (BFS)",
    short:
      "Sorral (FIFO) szintenként bejáró algoritmus; a BFS-fa a startból a legrövidebb élszám-távolságot adja. Lépésszáma O(n + m).",
    topicId: "02",
  },
  "bfs-fa": {
    term: "BFS-fa",
    short:
      "Azok az élek, amelyeken keresztül a szélességi bejárás először elér egy-egy csúcsot.",
    topicId: "02",
  },

  /* ── Hamilton & Euler (3. tétel) ── */
  "hamilton-kor": {
    term: "Hamilton-kör",
    short:
      "Olyan kör, amely a gráf minden csúcsát pontosan egyszer tartalmazza. (A csúcsokról szól, nem az élekről.)",
    topicId: "03",
  },
  "hamilton-ut": {
    term: "Hamilton-út",
    short:
      "Olyan út, amely a gráf minden csúcsát pontosan egyszer tartalmazza. Hamilton-körből bármely él elhagyásával adódik.",
    topicId: "03",
  },
  dirac: {
    term: "Dirac tétele",
    short:
      "Ha n ≥ 3 csúcsú egyszerű gráfban minden fok ≥ n/2, akkor van Hamilton-kör. Csak elégséges feltétel.",
    topicId: "03",
    anchor: "tetelek",
  },
  ore: {
    term: "Ore tétele",
    short:
      "Ha n ≥ 3 egyszerű gráfban minden nemszomszédos u,v párra d(u)+d(v) ≥ n, akkor van Hamilton-kör. Diracból következik. Csak elégséges.",
    topicId: "03",
    anchor: "tetelek",
  },
  "euler-seta": {
    term: "Euler-séta",
    short:
      "Olyan séta, amely a gráf minden élét pontosan egyszer tartalmazza. (Az élekről szól, nem a csúcsokról.)",
    topicId: "03",
  },
  "euler-korseta": {
    term: "Euler-körséta",
    short:
      "Zárt Euler-séta: minden élt egyszer jár be, és a kezdő- és végpontja azonos.",
    topicId: "03",
  },
  "euler-tetel": {
    term: "Euler tétele",
    short:
      "Összefüggő gráfra: Euler-körséta ⇔ minden fok páros; Euler-séta ⇔ legfeljebb két páratlan fokú csúcs. Teljes (szükséges és elégséges) feltétel.",
    topicId: "03",
    anchor: "tetelek",
  },
  hierholzer: {
    term: "Hierholzer algoritmusa",
    short:
      "Euler-körsétát épít: vaktában körsétákat jár be (páros fokoknál csak a startban akad el), majd ezeket egymásba fűzi, amíg minden élt lefed.",
    topicId: "03",
    anchor: "tetelek",
  },

  /* ── Gráfszínezés (4. tétel) ── */
  "kromatikus-szam": {
    term: "kromatikus szám, χ(G)",
    short:
      "A csúcsok helyes színezéséhez (szomszédos csúcsok különböző színűek) szükséges minimális színszám. χ(G) ≥ ω(G), χ(G) ≤ Δ(G)+1.",
    topicId: "04",
  },
  klikkszam: {
    term: "klikkszám, ω(G)",
    short:
      "A legnagyobb klikk (teljes részgráf, ahol mindenki mindenkivel szomszédos) csúcsszáma. Alsó korlát: ω(G) ≤ χ(G).",
    topicId: "04",
  },
  "moho-szinezes": {
    term: "mohó színezés",
    short:
      "Rögzített csúcssorrendben mindenki a legkisebb szabad színt kapja. Gyors, χ≤Δ+1 felső korlátot ad, de sorrendfüggő, nem mindig optimális.",
    topicId: "04",
  },
  intervallumgraf: {
    term: "intervallumgráf",
    short:
      "Csúcsaihoz zárt intervallumok rendelhetők a számegyenesen úgy, hogy két csúcs pontosan akkor szomszédos, ha intervallumaik metszők. Rá: χ(G)=ω(G).",
    topicId: "04",
    anchor: "tetelek",
  },
  "paros-graf": {
    term: "páros gráf",
    short:
      "A csúcsok két osztályba (A, B) oszthatók, minden él A és B között fut (χ≤2). Páros ⇔ nincs benne páratlan kör.",
    topicId: "04",
  },

  /* ── Párosítási alapfogalmak (5. tétel) ── */
  parositas: {
    term: "párosítás",
    short:
      "Élek halmaza (független élhalmaz), amelyek páronként nem osztanak meg csúcsot. A maximum méretű párosítás mérete ν(G).",
    topicId: "05",
  },
  ellefogas: {
    term: "lefogó élhalmaz",
    short:
      "Élek halmaza, amely minden csúcsot lefog (minden csúcsra illeszkedik belőle él). Minimális mérete ϱ(G); csak izolált pont nélkül értelmes.",
    topicId: "05",
  },
  "fuggetlen-ponthalmaz": {
    term: "független ponthalmaz",
    short:
      "Csúcsok halmaza, amelyek között nem fut él (semelyik kettő nem szomszédos). Maximum mérete α(G).",
    topicId: "05",
  },
  "lefogo-ponthalmaz": {
    term: "lefogó ponthalmaz",
    short:
      "Csúcsok halmaza, amely minden él legalább egy végpontját tartalmazza (vertex cover). Minimális mérete τ(G).",
    topicId: "05",
  },
  gallai: {
    term: "Gallai tétele",
    short:
      "α(G)+τ(G)=n minden gráfra; ν(G)+ϱ(G)=n izolált pont nélküli gráfra. Két komplementer egyenlőség a csúcsokra, illetve az élekre.",
    topicId: "05",
    anchor: "tetelek",
  },

  /* ── Párosítás páros gráfban (6. tétel) ── */
  javitout: {
    term: "javítóút",
    short:
      "Páros gráfban olyan út, amely M-szabad A-beli csúcsból indul, M-szabad B-beli csúcsban végződik, és minden páros sorszámú éle M-beli. Mentén a párokat átrendezve |M| eggyel nő.",
    topicId: "06",
  },
  "alternalo-ut": {
    term: "alternáló út",
    short:
      "Szabad A-beli csúcsból induló út, amelynek minden második éle M-beli, de NEM kell szabad B-csúcsban végződnie. Minden javítóút alternáló út, de nem fordítva.",
    topicId: "06",
  },
  szomszedsag: {
    term: "szomszédság, N(X)",
    short:
      "Egy X ⊆ A halmaz B-beli szomszédainak halmaza. Hall feltétele: minden X ⊆ A-ra |N(X)| ≥ |X|.",
    topicId: "06",
  },
  konig: {
    term: "Kőnig tétele",
    short:
      "Minden páros gráfra ν(G) = τ(G): a maximum párosítás mérete egyenlő a minimum lefogó ponthalmaz méretével. Csak páros gráfra igaz általánosan.",
    topicId: "06",
    anchor: "tetelek",
  },
  hall: {
    term: "Hall tétele",
    short:
      "A-t lefedő párosítás pontosan akkor létezik, ha minden X ⊆ A-ra |N(X)| ≥ |X| (Hall-feltétel).",
    topicId: "06",
    anchor: "tetelek",
  },
  frobenius: {
    term: "Frobenius tétele",
    short:
      "Teljes párosítás pontosan akkor létezik, ha |A| = |B| és minden X ⊆ A-ra |N(X)| ≥ |X|. Hall tétele teljes párosításra.",
    topicId: "06",
    anchor: "tetelek",
  },

  /* ── Élszínezés (7. tétel) ── */
  "regularis-paros-graf": {
    term: "reguláris páros gráf",
    short:
      "G=(A,B;E) páros gráf, amelyben minden csúcs foka ugyanaz a d. Ha d≥1, akkor létezik benne teljes párosítás.",
    topicId: "07",
  },
  elszinezes: {
    term: "élszínezés",
    short:
      "Az élek színezése úgy, hogy közös végpontú élek különböző színt kapjanak; azonos színű élek párosítást alkotnak.",
    topicId: "07",
  },
  "elkromatikus-szam": {
    term: "élkromatikus szám, χₑ(G)",
    short:
      "A G gráf éleinek helyes színezéséhez szükséges minimális színszám.",
    topicId: "07",
  },
  "delta-max-fok": {
    term: "Δ(G)",
    short:
      "G maximális fokszáma. Élszínezésnél mindig alsó korlát: Δ(G) ≤ χₑ(G).",
    topicId: "07",
  },
  vizing: {
    term: "Vizing tétele",
    short:
      "Minden egyszerű gráfra χₑ(G) ≤ Δ(G)+1; bizonyítás nélkül. Egyszerű gráfban χₑ csak Δ vagy Δ+1 lehet.",
    topicId: "07",
    anchor: "tetelek",
  },
  "konig-elszinezes": {
    term: "Kőnig élszínezési tétele",
    short:
      "Minden páros gráfra (párhuzamos élekkel is) χₑ(G)=Δ(G). Bizonyítás: teljes párosításokra bontás reguláris kiegészítéssel.",
    topicId: "07",
    anchor: "tetelek",
  },

  /* ── Hálózatok, folyamok (8. tétel) ── */
  halozat: {
    term: "hálózat",
    short:
      "(G, s, t, c) négyes: irányított gráf, egy s termelő (forrás), egy t fogyasztó (nyelő) és c : E → ℝ≥₀ kapacitásfüggvény.",
    topicId: "08",
  },
  folyam: {
    term: "folyam",
    short:
      "f : E → ℝ≥₀, amelyre 0 ≤ f(e) ≤ c(e) (kapacitáskorlát), és minden belső csúcsban a befolyó = kifolyó (megmaradás). Értéke m_f.",
    topicId: "08",
  },
  "st-vagas": {
    term: "st-vágás",
    short:
      "X ⊆ V csúcshalmaz, ahol s ∈ X és t ∉ X. Kapacitása c(X) = az X-ből kilépő élek kapacitásösszege (csak a kifelé menők!).",
    topicId: "08",
  },
  maradekhalozat: {
    term: "maradékhálózat (segédgráf)",
    short:
      "H_f: minden élhez előreél c(e)−f(e) maradékkapacitással (ha f<c), és visszaél f(e) kapacitással (ha f>0). A javítóút egy s→t út H_f-ben.",
    topicId: "08",
  },
  "edmonds-karp": {
    term: "Edmonds–Karp tétel",
    short:
      "Ha mindig a legrövidebb (legkevesebb élű) javítóutat választjuk (BFS), az eljárás ≤ n·m lépésben megáll; összidő O(n·m²). Biz. nélkül.",
    topicId: "08",
    anchor: "tetelek",
  },
  "egeszertekusegi-lemma": {
    term: "egészértékűségi lemma",
    short:
      "Egész kapacitások mellett létezik egészértékű maximális folyam, és a 0-ból indult javítóutas algoritmus ilyet talál.",
    topicId: "08",
    anchor: "tetelek",
  },

  /* ── Folyamok, diszjunkt utak, Menger (9. tétel) ── */
  "maximalis-folyam": {
    term: "maximális folyam",
    short:
      "Forrásból (s) nyelőbe (t) küldhető legnagyobb folyam egy kapacitásos hálózatban; a javítóutas (Ford–Fulkerson) algoritmus számolja.",
    topicId: "09",
    anchor: "tetelek",
  },
  "ford-fulkerson": {
    term: "Ford–Fulkerson tétel",
    short:
      "A maximális folyam értéke egyenlő a minimális vágás kapacitásával (max folyam = min vágás).",
    topicId: "08",
    anchor: "tetelek",
  },
  "javitoutas-algoritmus": {
    term: "javítóutas algoritmus",
    short:
      "A maximális folyamot iteratívan építi: amíg van javítóút a maradékhálózatban, növeli rajta a folyamot.",
    topicId: "09",
    anchor: "tetelek",
  },
  eldiszjunkt: {
    term: "éldiszjunkt utak",
    short:
      "Olyan s→t utak, amelyek közül semelyik kettőnek nincs közös ÉLe.",
    topicId: "09",
  },
  pontdiszjunkt: {
    term: "pontdiszjunkt utak",
    short:
      "Olyan s→t utak, amelyek közül semelyik kettőnek nincs s-től és t-től különböző közös CSÚCSa. Erősebb az éldiszjunktnál.",
    topicId: "09",
  },
  "lefogo-elhalmaz": {
    term: "utakat lefogó élhalmaz",
    short:
      "Élek halmaza, amelyet elhagyva nincs többé s→t út; minden ilyen út tartalmaz belőle élt.",
    topicId: "09",
  },
  "lefogo-csucshalmaz": {
    term: "utakat lefogó csúcshalmaz",
    short:
      "s-et és t-t nem tartalmazó csúcshalmaz, amelyet elhagyva nincs többé s→t út.",
    topicId: "09",
  },
  menger: {
    term: "Menger tétele",
    short:
      "Két csúcs közti diszjunkt utak maximális száma egyenlő az utakat lefogó (él- vagy csúcs-) halmaz minimális méretével.",
    topicId: "09",
    anchor: "tetelek",
  },
  "lambda-st": {
    term: "λ_G(s,t)",
    short:
      "Az s-ből t-be vezető éldiszjunkt utak maximális száma. Menger szerint = a lefogó élhalmazok minimális mérete.",
    topicId: "09",
  },
  "kappa-st": {
    term: "κ_G(s,t)",
    short:
      "Az s-ből t-be vezető pontdiszjunkt utak maximális száma. Mindig κ_G(s,t) ≤ λ_G(s,t).",
    topicId: "09",
  },
  "pont-szethuzas": {
    term: "pont-széthúzás",
    short:
      "A c(v) kapacitású v csúcsot egy (v₁,v₂) éllé bontjuk (befutó élek v₁-be, kilépők v₂-ből); a pontdiszjunkt Menger-tételek kulcstrükkje.",
    topicId: "09",
    anchor: "tetelek",
  },

  /* ── Többszörös összefüggőség, Kruskal (10. tétel) ── */
  "k-eldosszefuggo": {
    term: "k-szorosan élösszefüggő",
    short:
      "Bármely legföljebb k − 1 él törlése után is összefüggő marad a gráf.",
    topicId: "10",
  },
  "k-pontosszefuggo": {
    term: "k-szorosan pontösszefüggő",
    short:
      "Legalább k + 1 csúcsú, és bármely legföljebb k − 1 csúcs törlése után is összefüggő marad.",
    topicId: "10",
  },
  "lambda-g": {
    term: "λ(G)",
    short:
      "Élösszefüggőségi szám: a legnagyobb k, amelyre G k-szorosan élösszefüggő.",
    topicId: "10",
  },
  "kappa-g": {
    term: "κ(G)",
    short:
      "Pontösszefüggőségi szám: a legnagyobb k, amelyre G k-szorosan pontösszefüggő. Mindig κ(G) ≤ λ(G).",
    topicId: "10",
  },
  mst: {
    term: "minimális összsúlyú feszítőfa (MST)",
    short:
      "Összefüggő, élsúlyozott gráf legkisebb összsúlyú feszítőfája — a legolcsóbb hálózat, amely minden csúcsot összeköt.",
    topicId: "10",
  },
  kruskal: {
    term: "Kruskal algoritmusa",
    short:
      "Mohó MST-algoritmus: az éleket súly szerint növekvő sorrendben nézi, és bevesz egy élt, ha az nem zár kört (különböző komponenseket köt).",
    topicId: "10",
  },
};

/** Fogalom lekérése kulcs alapján. */
export function getGlossary(key: string): GlossaryEntry | undefined {
  return glossary[key];
}
