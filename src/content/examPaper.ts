/*
 * Vizsgalap-tartalom — a hivatalos tételsor (bsz2_tetelsor_2026tavasz.pdf)
 * szó szerinti, formázás-hű újraszedése.
 *
 * Cél: a lap PONTOSAN úgy nézzen ki, mint a vizsgán kiosztott papír
 * (szedett, félkövér kiemelésekkel), DE ezen a dedikált oldalon MINDEN
 * érdemi kifejezésre egérrel ráhúzva rövid, de ÖNMAGÁBAN is elég részletes
 * tooltip mutatja, mit kell ott mondani a vizsgán — a definíció / tétel
 * kimondható változatával, hogy megnyitás nélkül is felmondható legyen.
 *
 * Egy szegmens = a mondat egy darabja:
 *  - `bold`: a hivatalos lapon félkövér (elégséges szinthez tudni kell).
 *  - `note`: tooltip szövege — a kimondható tudás + mire figyelj.
 *  - `topicId`: kidolgozott tétel azonosítója ("01".."10"), link a tananyagba.
 *  - `anchor`: szekció-horgony a céltételen belül (alap: "definiciok").
 *
 * A `text` és a `note` is tartalmazhat inline LaTeX-et `$...$` jelöléssel
 * (TS-stringben a backslash duplázandó: `$\\chi(G)$`).
 */

export interface ExamSegment {
  text: string;
  /** A hivatalos lapon félkövér (kötelező tudás elégségeshez). */
  bold?: boolean;
  /** Tooltip: mit kell itt mondani a vizsgán / mire figyelj. */
  note?: string;
  /** Kidolgozott tétel azonosítója, ha a tooltip linkeljen oda. */
  topicId?: string;
  /** Szekció-horgony a céltételen belül (alapért. "definiciok"). */
  anchor?: string;
}

export interface ExamTopic {
  number: number;
  /** registry id ("01".."10") — a tétel megnyitásához. */
  id: string;
  segments: ExamSegment[];
}

export const examTitle = "Bevezetés a számításelméletbe II. vizsgatételek";
export const examSubtitle = "2025/2026. tanév, második félév";

export const examTopics: ExamTopic[] = [
  {
    number: 1,
    id: "01",
    segments: [
      {
        text: "Gráfelméleti alapfogalmak:",
        note: "Ez a bevezető tétel a definíciókról szól: mindent pontosan, példával kell tudni mondani. Ide más tételekből is szoktak egy-egy definíciót kérni.",
        topicId: "01",
      },
      { text: " " },
      {
        text: "gráf, egyszerű gráf",
        bold: true,
        note: "Gráf: $G=(V,E)$, ahol $V$ a csúcsok, $E$ az élek (csúcspárok) halmaza. Egyszerű gráf: véges, nincs hurokél (csúcs önmagával) és nincs párhuzamos él (két csúcs közt legfeljebb 1 él). Fokszám $d(v)$ = a $v$-re illeszkedő élek száma.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "komplementer gráf",
        note: "$\\bar{G}$ ugyanazon a csúcshalmazon: két csúcs $\\bar{G}$-ben pontosan akkor szomszédos, ha $G$-ben NEM volt az. Csak egyszerű gráfra értelmes. Pl. $\\bar{K_n}$ üres gráf.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "izomorfia, részgráf",
        bold: true,
        note: "$G\\cong H$ (izomorf): van olyan $f:V_G\\to V_H$ bijekció, amely megőrzi a szomszédságot ($uv$ él $\\iff f(u)f(v)$ él). Az azonos fokszámsorozat SZÜKSÉGES, de nem elégséges — kérhetnek rá ellenpéldát. Részgráf: csúcsok és/vagy élek elhagyásával kapott gráf.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "feszített részgráf",
        note: "Egy $X\\subseteq V$ csúcshalmaz által feszített részgráf: csak csúcsokat törlünk ($V\\setminus X$-et), és $X$ csúcsai közt MINDEN eredeti él megmarad. Szemben a sima részgráffal, ahol éleket is szabadon törölhetünk.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "élsorozat, séta",
        note: "Séta (élsorozat): csúcsok és élek váltakozó sorozata $v_0 e_1 v_1 \\dots v_k$, ahol $e_i=v_{i-1}v_i$. Csúcs és él is ismétlődhet. A séta hossza az élek száma. Innen szűkítéssel jön az út és a kör.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "út, kör, összefüggő gráf",
        bold: true,
        note: "Út: olyan séta, ahol NINCS ismételt csúcs. Kör: zárt séta ($v_0=v_k$), amiben a belső csúcsok különbözők. Összefüggő gráf: bármely két csúcs közt van út. A séta/út/kör pontos elhatárolását szeretik kérdezni.",
        topicId: "01",
      },
      { text: ", " },
      {
        text: "(összefüggő) komponens",
        note: "Komponens: a gráf egy maximális összefüggő része (az „egy úton elérhető” reláció ekvivalenciaosztályai). Egy gráf pontosan akkor összefüggő, ha egyetlen komponense van.",
        topicId: "01",
      },
      { text: ". " },
      {
        text: "A legrövidebb út feladat nemnegatív élsúlyokkal",
        note: "Adott nemnegatív $\\ell(e)\\ge0$ élsúlyú gráfban keressük az $s$-ből $t$-be vezető legkisebb összsúlyú utat. A nemnegativitás lényeges: negatív él esetén a mohó Dijkstra elromlik.",
        topicId: "01",
        anchor: "vizualizacio-0",
      },
      { text: ", " },
      {
        text: "Dijkstra algoritmusa",
        bold: true,
        note: "Minden csúcshoz $d(v)$ ideiglenes távolságcímke (start: $d(s)=0$, más $\\infty$). Lépés: a legkisebb címkéjű még nyitott csúcsot véglegesítjük, majd a szomszédait relaxáljuk ($d(u)\\gets\\min(d(u),d(v)+\\ell(vu))$). A véglegesített címke már optimális. Lépésszám kupaccal $O((n+e)\\log n)$.",
        topicId: "01",
        anchor: "vizualizacio-0",
      },
      { text: "." },
    ],
  },
  {
    number: 2,
    id: "02",
    segments: [
      {
        text: "Becslés összefüggő gráf, illetve körmentes gráf éleinek számára",
        note: "$n$ csúcsú összefüggő gráf éleinek száma legalább $n-1$. Körmentes gráf éleinek száma legfeljebb $n-1$. Mindkettőnél az egyenlőség pontosan a fákra teljesül. A bizonyítás ötletét (pl. él-eltávolítás / komponensszámlálás) kérhetik.",
        topicId: "02",
      },
      { text: ". " },
      {
        text: "Fa fogalma",
        bold: true,
        note: "Fa = összefüggő ÉS körmentes gráf. Ekvivalens jellemzések ($n$ csúcsra): (1) fa; (2) összefüggő és $n-1$ éle van; (3) körmentes és $n-1$ éle van; (4) bármely két csúcs közt EGYÉRTELMŰ út vezet. Jobb jegyhez ezek ekvivalenciáját is.",
        topicId: "02",
      },
      { text: ", " },
      {
        text: "fák egyszerű tulajdonságai",
        note: "Minden legalább 2 csúcsú fának van legalább 2 levele (1 fokú csúcs). Bármely él elhagyása szétvágja (2 komponens); bármely új él behúzása pontosan 1 kört zár. Ezek indoklását kérhetik.",
        topicId: "02",
      },
      { text: ". " },
      {
        text: "Feszítőfa fogalma",
        bold: true,
        note: "Feszítőfa: a gráf MINDEN csúcsát tartalmazó, fa-részgráf (összefüggő, körmentes, feszítő). Egy gráfnak pontosan akkor van feszítőfája, ha összefüggő.",
        topicId: "02",
      },
      { text: ", " },
      {
        text: "annak létezése",
        note: "Minden összefüggő gráfnak van feszítőfája. Bizonyítás: amíg van kör, dobjunk el belőle egy élt (összefüggő marad); vagy építsük fel BFS/DFS-fával a startból. Az érvelés menetét kérhetik.",
        topicId: "02",
      },
      { text: ". " },
      {
        text: "Szélességi bejárás (BFS)",
        bold: true,
        note: "BFS: a startból SOR (FIFO) segítségével szintenként járjuk be a gráfot — előbb a szomszédok, aztán azok szomszédai. Minden csúcsot egyszer sorba teszünk. A megtalált fa-élek adják a legrövidebb (élszámú) utakat a starttól.",
        topicId: "02",
        anchor: "vizualizacio-0",
      },
      { text: ", " },
      {
        text: "annak lépésszáma, BFS-fa",
        note: "BFS lépésszáma $O(n+e)$ (minden csúcsot és élt konstansszor érintünk). A BFS-fa a bejárás fa-éleiből áll; benne a starttól $v$-ig vezető út a lehető LEGKEVESEBB élből áll (legrövidebb út élszámban).",
        topicId: "02",
        anchor: "vizualizacio-0",
      },
      { text: "." },
    ],
  },
  {
    number: 3,
    id: "03",
    segments: [
      {
        text: "Hamilton-körök és -utak",
        bold: true,
        note: "Hamilton-kör: minden csúcsot PONTOSAN EGYSZER érintő kör. Hamilton-út: minden csúcsot pontosan egyszer érintő út. Fontos: a csúcsokról szól (nem az élekről, mint Euler). Nincs rá szép szükséges-és-elégséges feltétel.",
        topicId: "03",
      },
      { text: ". " },
      {
        text: "Szükséges feltétel Hamilton-kör/-út létezésére",
        note: "Ha van Hamilton-kör, akkor bármely $k$ csúcs törlésével a maradék legfeljebb $k$ komponensre esik (útnál: legfeljebb $k+1$). Ha ez sérül, NINCS Hamilton-kör — jó ellenpélda-eszköz.",
        topicId: "03",
        anchor: "tetelek",
      },
      { text: ". Elégséges feltételek: " },
      {
        text: "Dirac és Ore tétele",
        note: "Dirac: ha $n\\ge3$ és minden csúcs foka $\\ge n/2$, van Hamilton-kör. Ore: ha $n\\ge3$ és minden NEM szomszédos $u,v$ párra $d(u)+d(v)\\ge n$, van Hamilton-kör. Mindkettő ELÉGSÉGES, nem szükséges (van gráf feltétel nélkül is Hamilton-körrel).",
        topicId: "03",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Euler-séták és -körséták",
        bold: true,
        note: "Euler-séta: MINDEN ÉLT pontosan egyszer használó séta. Euler-körséta (zárt): ugyanez, de $s=t$-ben zárul. Az élekről szól — ne keverd a Hamiltonnal (az a csúcsokról).",
        topicId: "03",
      },
      { text: ", " },
      {
        text: "ezek létezésének szükséges és elégséges feltétele",
        note: "Összefüggő gráfban: Euler-KÖRSÉTA $\\iff$ minden csúcs foka páros. Euler-SÉTA (nyílt) $\\iff$ pontosan 0 vagy 2 páratlan fokú csúcs (a séta a két páratlan fokú közt megy). Ez pontos jellemzés — kimondani!",
        topicId: "03",
        anchor: "tetelek",
      },
      { text: "." },
    ],
  },
  {
    number: 4,
    id: "04",
    segments: [
      {
        text: "Gráfok színezése",
        note: "Jó (szabályos) csúcsszínezés: minden csúcs kap egy színt úgy, hogy szomszédos csúcsok színe különböző. Cél: minél kevesebb szín. Kérhetnek konkrét gráf optimális kiszínezését.",
        topicId: "04",
      },
      { text: ", " },
      {
        text: "$\\chi(G)$ és $\\omega(G)$ fogalma",
        bold: true,
        note: "$\\chi(G)$ (kromatikus szám): a legkevesebb szín, amivel $G$ jól színezhető. $\\omega(G)$ (klikkszám): a legnagyobb teljes részgráf (klikk) csúcsszáma. Pl. $\\chi(K_n)=\\omega(K_n)=n$.",
        topicId: "04",
      },
      { text: ". " },
      {
        text: "Reláció $\\chi(G)$ és $\\omega(G)$ között",
        bold: true,
        note: "Mindig $\\chi(G)\\ge\\omega(G)$ (egy $\\omega$ csúcsú klikk mind külön színt igényel). Egyenlőség NEM mindig áll: az $C_5$ ötszögnél $\\omega=2$, de $\\chi=3$.",
        topicId: "04",
        anchor: "tetelek",
      },
      { text: ", " },
      {
        text: "$\\chi(G)$ lehetséges értékei olyan gráfokra, amikre $\\omega(G)=2$",
        note: "$\\omega(G)=2$ = háromszögmentes gráf (van él, de nincs $K_3$). Meglepő: ilyenkor $\\chi(G)$ AKÁRMILYEN nagy lehet — létezik háromszögmentes gráf tetszőleges nagy kromatikus számmal. Tehát $\\chi$-t nem korlátozza $\\omega$.",
        topicId: "04",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Mohó színezés",
        note: "Rögzített csúcssorrendben mindegyik csúcsnak a legkisebb olyan színt adjuk, amit a már színezett szomszédai nem használnak. Legfeljebb $\\Delta(G)+1$ színt használ. A színezés jósága a sorrenden múlik.",
        topicId: "04",
        anchor: "vizualizacio-0",
      },
      { text: ". " },
      {
        text: "$\\chi(G)$ viszonya $\\Delta(G)$-hez",
        note: "$\\Delta(G)$ = a legnagyobb fokszám. A mohó színezésből $\\chi(G)\\le\\Delta(G)+1$. Egyenlőség pl. teljes gráfra ($K_n$) és páratlan körre. (Brooks tétele: egyébként $\\chi\\le\\Delta$.)",
        topicId: "04",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Intervallumgráfok, algoritmus ezek optimális színezésére",
        note: "Intervallumgráf: csúcsai számegyenes-intervallumok, két csúcs szomszédos, ha intervallumaik metszik egymást. Ha a csúcsokat BAL VÉGPONT szerint rendezve mohón színezzük, OPTIMÁLIS színezést kapunk, és $\\chi=\\omega$.",
        topicId: "04",
        anchor: "vizualizacio-0",
      },
      { text: ". " },
      {
        text: "Páros gráf fogalma",
        bold: true,
        note: "Páros gráf: a csúcsok két osztályra ($A,B$) bonthatók úgy, hogy minden él $A$ és $B$ közt megy (osztályon belül nincs él). Ez épp $\\chi(G)\\le2$.",
        topicId: "04",
      },
      { text: ", " },
      {
        text: "kapcsolat a páratlan körökkel",
        note: "TÉTEL: $G$ páros $\\iff$ nincs benne páratlan hosszú kör. Bizonyítás iránya: BFS-szintek szerinti 2-színezés akkor jó, ha nincs páratlan kör. Jó jegyhez ezt kell tudni indokolni.",
        topicId: "04",
        anchor: "tetelek",
      },
      { text: "." },
    ],
  },
  {
    number: 5,
    id: "05",
    segments: [
      {
        text: "Párosítás",
        bold: true,
        note: "Párosítás ($M\\subseteq E$): páronként közös csúcs nélküli élek halmaza (egy csúcshoz legfeljebb egy $M$-beli él illeszkedik). Teljes párosítás: minden csúcsot lefed. Ez a tétel alapfogalma.",
        topicId: "05",
      },
      { text: " fogalma. " },
      {
        text: "Független élhalmaz, lefogó élhalmaz, független ponthalmaz, lefogó ponthalmaz",
        bold: true,
        note: "Független élhalmaz = párosítás (közös csúcs nélküli élek). Lefogó élhalmaz: minden csúcsot fed legalább egy él. Független ponthalmaz: páronként nem szomszédos csúcsok. Lefogó ponthalmaz: minden élnek van benne végpontja. Figyelj: él vagy pont fed, és pont vagy él a halmaz.",
        topicId: "05",
      },
      { text: ", illetve " },
      {
        text: "$\\nu(G)$, $\\varrho(G)$, $\\alpha(G)$ és $\\tau(G)$ fogalmai",
        bold: true,
        note: "$\\nu(G)$ = MAX független élhalmaz (párosítás) mérete. $\\varrho(G)$ = MIN lefogó élhalmaz. $\\alpha(G)$ = MAX független ponthalmaz. $\\tau(G)$ = MIN lefogó ponthalmaz. A max/min irány és a jelölések bevésése kritikus.",
        topicId: "05",
      },
      { text: ", " },
      {
        text: "ezek egymással való kapcsolatai",
        note: "Mindig $\\nu(G)\\le\\tau(G)$ (minden párosítás-élhez kell külön lefogó pont) és $\\alpha(G)\\le\\varrho(G)$. Alaptény: $T$ lefogó ponthalmaz $\\iff V\\setminus T$ független ponthalmaz.",
        topicId: "05",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Gallai tétele",
        note: "Gallai: $\\alpha(G)+\\tau(G)=n$ (bármely gráfra), és izolált pont nélküli gráfra $\\nu(G)+\\varrho(G)=n$. A két azonosságot és a feltételt (izolált pont) kell tudni.",
        topicId: "05",
        anchor: "tetelek",
      },
      { text: "." },
    ],
  },
  {
    number: 6,
    id: "06",
    segments: [
      {
        text: "Párosítások páros gráfban",
        note: "Páros gráfban a párosításelmélet éles: itt igazak a Kőnig/Hall/Frobenius tételek. Alapfogalmak (párosítás, lefogás) itt is kérdezhetők, illetve a max párosítás keresése.",
        topicId: "06",
      },
      { text: ", " },
      {
        text: "a javítóutas algoritmus, Kőnig, Hall",
        bold: true,
        note: "Javítóút: $M$-hez képest alternáló út két párosítatlan csúcs közt; mentén cserélve $M$ egy éllel nő. $M$ maximális $\\iff$ nincs javítóút. Kőnig: páros gráfban $\\nu(G)=\\tau(G)$. Hall: az $A$ oldalt lefedő párosítás $\\iff$ minden $X\\subseteq A$-ra $|N(X)|\\ge|X|$ (Hall-feltétel).",
        topicId: "06",
        anchor: "tetelek",
      },
      { text: " és " },
      {
        text: "Frobenius tételei",
        note: "Frobenius: egy páros gráfban VAN TELJES párosítás $\\iff$ $|A|=|B|$ és a Hall-feltétel ($|N(X)|\\ge|X|$) minden $X\\subseteq A$-ra teljesül. Lényegében a Hall-tétel teljes párosításra fogalmazva.",
        topicId: "06",
        anchor: "tetelek",
      },
      { text: "." },
    ],
  },
  {
    number: 7,
    id: "07",
    segments: [
      {
        text: "Teljes párosítás létezése reguláris páros gráfban",
        note: "Minden $k$-reguláris ($k\\ge1$) páros gráfnak van teljes párosítása (a Hall-feltétel élszámlálásból adódik). Sőt az élhalmaz $k$ diszjunkt teljes párosításra bomlik. A bizonyítás gondolatát kérhetik.",
        topicId: "07",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Gráfok élszínezése, $\\chi_e(G)$ fogalma és viszonya $\\Delta(G)$-hez.",
        bold: true,
        note: "Élszínezés: az éleket színezzük úgy, hogy KÖZÖS CSÚCSÚ élek különböző színűek. $\\chi_e(G)$ (élkromatikus szám): a szükséges legkevesebb szín. Alsó becslés: $\\chi_e(G)\\ge\\Delta(G)$ (egy csúcs $\\Delta$ éle mind más szín).",
        topicId: "07",
      },
      { text: " " },
      {
        text: "Vizing-tétel",
        note: "Vizing (biz. nélkül): EGYSZERŰ gráfra $\\Delta(G)\\le\\chi_e(G)\\le\\Delta(G)+1$. Tehát mindig csak $\\Delta$ vagy $\\Delta+1$ szín kell. Csak kimondani kell.",
        topicId: "07",
        anchor: "tetelek",
      },
      { text: " (biz. nélkül), " },
      {
        text: "Kőnig tétele",
        note: "Kőnig élszínezési tétele: PÁROS gráfra $\\chi_e(G)=\\Delta(G)$ (a Vizing-korlát alsó vége). Ne keverd a 6. tétel Kőnig-tételével ($\\nu=\\tau$) — ugyanaz a név, más állítás.",
        topicId: "07",
        anchor: "tetelek",
      },
      { text: " a páros gráfok élkromatikus számáról." },
    ],
  },
  {
    number: 8,
    id: "08",
    segments: [
      {
        text: "Hálózat",
        note: "Hálózat: irányított gráf kijelölt $s$ forrással és $t$ nyelővel, minden élen $c(e)\\ge0$ kapacitással. Ez a folyamelmélet alapszínpada.",
        topicId: "08",
      },
      { text: ", " },
      {
        text: "folyam és $st$-vágás fogalma, folyam értéke, vágás kapacitása.",
        bold: true,
        note: "Folyam: minden élen $0\\le f(e)\\le c(e)$, és minden $s,t$-től különböző csúcsban a be- és kifolyó folyam egyenlő (megmaradás). $st$-vágás: $V$ olyan $(X,\\bar X)$ felbontása, ahol $s\\in X, t\\in\\bar X$. Folyam értéke $m_f$: az $s$-ből kilépő nettó folyam. Vágás kapacitása $c(X)$: az $X\\to\\bar X$ élek kapacitásösszege.",
        topicId: "08",
      },
      { text: " " },
      {
        text: "Algoritmus maximális folyam és minimális vágás megkeresésére, Ford-Fulkerson tétel",
        bold: true,
        note: "Ford–Fulkerson tétel: MAX folyam értéke = MIN vágás kapacitása. Algoritmus: a maradékgráfban keresünk $s\\to t$ javítóutat, mentén növeljük a folyamot, amíg van ilyen. Ha nincs, a folyam maximális, és az elérhető csúcsok adják a min vágást.",
        topicId: "08",
        anchor: "tetelek",
      },
      { text: ", " },
      {
        text: "Edmonds-Karp tétel (biz. nélkül)",
        note: "Edmonds–Karp (biz. nélkül): ha mindig a LEGRÖVIDEBB (legkevesebb élű, BFS-sel talált) javítóutat választjuk, a lépésszám $O(n e^2)$ — a kapacitások nagyságától FÜGGETLENÜL polinomiális. Csak kimondani kell.",
        topicId: "08",
        anchor: "tetelek",
      },
      { text: ". " },
      {
        text: "Egészértékűségi lemma",
        note: "Ha minden kapacitás egész, akkor van EGÉSZ ÉRTÉKŰ maximális folyam (a Ford–Fulkerson-lépések végig egészben maradnak). Fontos következmény pl. a párosítások folyammá alakításánál.",
        topicId: "08",
        anchor: "tetelek",
      },
      { text: "." },
    ],
  },
  {
    number: 9,
    id: "09",
    segments: [
      {
        text: "A folyamprobléma általánosításai",
        note: "A max folyam / min vágás modell másra is ráhúzható: több forrás/nyelő, csúcskapacitás, alsó korlátok. Itt fő cél: utak DISZJUNKTSÁGÁNAK kérdéseit folyamra visszavezetni.",
        topicId: "09",
      },
      { text: ". " },
      {
        text: "Menger pontpárok közötti éldiszjunkt és pontdiszjunkt utak létezésére vonatkozó tételei irányított és irányítatlan gráfban",
        bold: true,
        note: "Menger: a MAX éldiszjunkt $s\\to t$ utak száma = a MIN, $s$-t $t$-től elvágó ÉLhalmaz mérete. Pontdiszjunkt változat: MAX pontdiszjunkt utak = MIN elvágó (belső) PONThalmaz. Négy eset: él/pont × irányított/irányítatlan (a pontdiszjunkt esetek biz. nélkül). Figyelj, melyiket kérik!",
        topicId: "09",
        anchor: "tetelek",
      },
      { text: " (a pontdiszjunkt esetekben bizonyítás nélkül), " },
      {
        text: "$\\lambda_G(s,t)$ és $\\kappa_G(s,t)$ fogalma",
        bold: true,
        note: "$\\lambda_G(s,t)$: a MAX éldiszjunkt $s\\to t$ utak száma (= min elvágó élhalmaz). $\\kappa_G(s,t)$: a MAX pontdiszjunkt (belső pontban diszjunkt) $s\\to t$ utak száma (= min elvágó ponthalmaz). Menger tételei épp ezek min-max alakjai.",
        topicId: "09",
      },
      { text: ". " },
      {
        text: "Éldiszjunkt utak létezésének eldöntése (irányított és irányítatlan gráfban) folyamok segítségével",
        note: "Adjunk minden élnek 1 kapacitást: ekkor a max (egész) folyam értéke $=\\lambda_G(s,t)$, és a folyam éldiszjunkt utakra bontható. Így a Menger-kérdés Ford–Fulkersonnal eldönthető. Irányítatlan gráfnál minden élt oda-vissza iránnyal helyettesítünk.",
        topicId: "09",
        anchor: "vizualizacio-0",
      },
      { text: "." },
    ],
  },
  {
    number: 10,
    id: "10",
    segments: [
      {
        text: "Többszörös összefüggőség és élösszefüggőség",
        bold: true,
        note: "$G$ $k$-szorosan (pont)összefüggő: legalább $k+1$ csúcsa van, és bármely legfeljebb $k-1$ csúcs törlése után is összefüggő marad. $k$-szorosan élösszefüggő: bármely legfeljebb $k-1$ él törlése után is összefüggő.",
        topicId: "10",
      },
      { text: ", illetve " },
      {
        text: "$\\kappa(G)$ és $\\lambda(G)$",
        bold: true,
        note: "$\\kappa(G)$ (pontösszefüggőség): a legkisebb csúcshalmaz mérete, amit törölve a gráf szétesik vagy 1 pontra fogy. $\\lambda(G)$ (élösszefüggőség): a legkisebb elvágó élhalmaz mérete. Alaplánc: $\\kappa(G)\\le\\lambda(G)\\le\\delta(G)$ (min fokszám).",
        topicId: "10",
      },
      { text: " fogalma, " },
      {
        text: "Menger ezekre vonatkozó tételei",
        note: "Globális Menger: $\\lambda(G)$ = a min $s,t$-t elvágó élhalmaz maximuma minden $s,t$ párra (= max éldiszjunkt utak minimuma). $\\kappa(G)$ hasonlóan pontokra (biz. nélkül). A 9. tétel lokális Menger-tételeinek globális párja.",
        topicId: "10",
        anchor: "tetelek",
      },
      { text: " (a pontösszefüggőség és $\\kappa(G)$ esetében bizonyítás nélkül). " },
      {
        text: "Minimális összsúlyú feszítőfa",
        note: "Élsúlyozott összefüggő gráfban a legkisebb élsúlyösszegű feszítőfa (MST). Kruskal (és Prim) mohó algoritmusa találja meg. A feladatot konkrét gráfon kérhetik.",
        topicId: "10",
        anchor: "vizualizacio-0",
      },
      { text: ", " },
      {
        text: "Kruskal algoritmusa",
        bold: true,
        note: "Kruskal: az éleket NÖVEKVŐ súly szerint vesszük sorra, és beveszünk egy élt, ha nem zár kört a már bevettekkel (különben kihagyjuk). $n-1$ él után kész. Optimalitás: cserés (kicserélő) érveléssel bizonyítható. Le kell tudni futtatni.",
        topicId: "10",
        anchor: "vizualizacio-0",
      },
      { text: "." },
    ],
  },
];
