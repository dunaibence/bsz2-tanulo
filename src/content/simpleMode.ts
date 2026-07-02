import type { RichText } from "./types";

export interface SimpleTheoremText {
  statement?: RichText;
  intuition?: RichText;
  proofSketch?: RichText[];
}

/**
 * Egyszerű mód: ugyanazt a tételstruktúrát használja, mint a hivatalos nézet,
 * csak az egyes definíciók és tételek szövegét cseréli emberibb magyarázatra.
 * Az array-indexek a topic fájlban lévő definitions/theorems sorrendjét követik.
 */
export interface SimpleTopicContent {
  oralOpening?: RichText;
  definitionBodies?: RichText[];
  theorems?: SimpleTheoremText[];
}

export const simpleTopics: Record<string, SimpleTopicContent> = {
  "01": {
    oralOpening:
      "Ebben a tételben először megtanuljuk, hogyan beszélünk gráfokról pontosan, aztán megnézzük, hogyan talál Dijkstra **legrövidebb utat**. Gondolj térképre: csúcsok = helyek, élek = utak közöttük.",
    definitionBodies: [
      "A [[graf|gráf]] dolgokat és köztük lévő kapcsolatokat ír le. Példa: városok a csúcsok, utak köztük az élek. Az [[egyszeru-graf|egyszerű gráfban]] nincs hurokél és két csúcs között nincs több párhuzamos él.",
      "A [[fokszam|fokszám]] azt mondja meg, hány él csatlakozik egy csúcshoz. Példa: ha egy városból 3 út indul, akkor a fokszáma 3. A kézfogás-lemma lényege: minden él két csúcshoz tartozik, ezért a fokszámok összege kétszerese az élszámnak.",
      "A [[komplementer|komplementer gráf]] az ellenkező kapcsolatokat mutatja: ami G-ben él volt, az a komplementerben nincs; ami G-ben hiányzott két különböző csúcs között, az ott él lesz.",
      "A [[reszgraf|részgráf]] olyan, mintha kitörölnénk csúcsokat vagy éleket. A [[feszitett-reszgraf|feszített részgráfnál]] kiválasztunk néhány csúcsot, és minden köztük meglévő eredeti élt megtartunk.",
      "Két gráf [[izomorfia|izomorf]], ha lényegében ugyanaz a kapcsolati rajz, csak máshogy neveztük el vagy rajzoltuk a csúcsokat. Nem a rajz számít, hanem hogy ki kivel van összekötve.",
      "Az [[elsorozat|élsorozat]] egy bejárás. [[seta|Sétánál]] az élek nem ismétlődnek, [[ut|útnál]] a csúcsok sem. A [[kor|kör]] olyan bejárás, ami visszaér a kiinduló csúcsba.",
      "A gráf [[osszefuggo|összefüggő]], ha bármely két csúcs között el lehet jutni valamilyen úton. Ha nem összefüggő, akkor külön „szigetekre”, azaz komponensekre esik szét.",
      "A legrövidebb út feladatban egy kezdőcsúcsból keressük minden csúcshoz a legkisebb összsúlyú utat. Példa: útvonaltervezőben a legkisebb távolságú vagy költségű út.",
    ],
    theorems: [
      {
        statement:
          "Ha valahogy el lehet jutni u-ból v-be, akkor lehet úgy is, hogy közben nem körözünk feleslegesen: a bejárásból kivághatók az ismétlődő részek, és marad egy út.",
        intuition:
          "Példa: ha séta közben visszatérsz egy korábbi pontra, akkor azt a kitérőt kihagyhatod.",
      },
      {
        statement:
          "[[dijkstra|Dijkstra algoritmusa]] nemnegatív élsúlyoknál működik. Mindig kiválasztja a még nem lezárt csúcsok közül azt, amelyik jelenleg a legközelebb van, és ezt véglegesnek tekinti.",
        intuition:
          "Azért biztonságos, mert negatív él nélkül később már nem tud váratlanul olcsóbb út előkerülni egy lezárt csúcshoz.",
      },
    ],
  },

  "02": {
    oralOpening:
      "Itt a fák és a BFS a lényeg. A [[fa|fa]] olyan összekötött gráf, ahol nincs felesleges kör. A [[bfs|BFS]] pedig szintenként terjed, mint vízgyűrű a startcsúcsból.",
    definitionBodies: [
      "A [[fa|fa]] összefüggő és körmentes gráf. Emberien: minden csúcs elérhető, de nincs benne kerülőút. Emiatt egy fa nagyon takarékos összekötés.",
      "A [[level|levél]] 1 fokú csúcs: olyan végpont, ahonnan csak egy él indul. Egy legalább kétcsúcsú fában mindig van legalább két ilyen végpont.",
      "A [[feszitofa|feszítőfa]] az eredeti gráf összes csúcsát megtartja, de csak annyi élt hagy meg, hogy még éppen minden össze legyen kötve. Példa: sok útból kiválasztjuk a minimális összekötő vázat.",
      "A [[bfs-fa|BFS-fa]] azokat az éleket tartalmazza, amelyeken keresztül a BFS először elér egy csúcsot. Ez súlyozatlan gráfban legrövidebb élszámú útvonalakat ad a startból.",
    ],
    theorems: [
      {
        statement:
          "Összefüggő gráfhoz legalább $n-1$ él kell, körmentes gráfban legfeljebb $n-1$ él lehet. A fa pont a kettő egyszerre, ezért $m=n-1$.",
        intuition:
          "Ha túl kevés él van, nem tud minden összekapcsolódni. Ha túl sok él van egy körmentes gráfban, előbb-utóbb kört zárnánk.",
      },
      {
        statement:
          "Fában bármely két csúcs között pontosan egy út vezet.",
        intuition:
          "Ha két külön út lenne, azok együtt kört adnának. De fában nincs kör.",
      },
      {
        statement:
          "Egy gráfnak pontosan akkor van [[feszitofa|feszítőfája]], ha összefüggő.",
        intuition:
          "Ha nem összefüggő, nincs mód minden csúcsot egy fába kötni. Ha összefüggő, felesleges éleket elhagyva kapunk feszítőfát.",
      },
      {
        statement:
          "A [[bfs|BFS]] sorral dolgozik, és minden csúcsot/élt csak kevésszer néz meg, ezért szomszédsági listával $O(n+m)$ idejű.",
        intuition:
          "Úgy működik, mint a hullám: először távolság 1, aztán 2, aztán 3. Ezért ad legrövidebb élszám-távolságot.",
      },
    ],
  },

  "03": {
    oralOpening:
      "Két külön világot tartok szét. A **[[hamilton-kor|Hamilton]]**-fogalmak a **csúcsokról** szólnak: minden helyet (csúcsot) pontosan egyszer akarok megérinteni — mint egy körutazás, ahol minden városban pont egyszer alszom. Az **[[euler-seta|Euler]]**-fogalmak az **élekről** szólnak: minden utat (élt) pontosan egyszer akarok bejárni — mint a postás, aki minden utcán végigmegy, de városokba (csúcsokba) többször is beugorhat.\n\nHamiltonra csak **„ha ennyi, akkor biztos van”** típusú (elégséges) feltételeink vannak (Dirac, Ore), illetve egy kizáró (szükséges) feltétel. Eulerre viszont **pontos recept** van: a fokok párossága mindent eldönt.",
    definitionBodies: [
      "A [[hamilton-kor|Hamilton-kör]] egy körutazás, ami minden csúcsot pontosan egyszer érint, és visszaér oda, ahonnan indult. Nem érdekel, hány él marad ki — csak hogy minden csúcson egyszer legyek.",
      "A [[hamilton-ut|Hamilton-út]] ugyanez, csak nem kell visszaérni a kezdőpontba: egy nyitott útvonal, ami minden csúcsot egyszer érint. Ha egy Hamilton-körből kiveszek egy élt, Hamilton-utat kapok.",
      "Az [[euler-seta|Euler-séta]] olyan bejárás, ami minden élen pontosan egyszer megy végig. Gondolj a ceruzás rejtvényre: rajzold le az ábrát egy vonallal, a ceruza felemelése nélkül, és úgy, hogy egy vonalat se húzz kétszer.",
      "Az [[euler-korseta|Euler-körséta]] ugyanez, de a végén visszaérsz a kiinduló csúcsba (zárt vonal). A postás példa: minden utcán egyszer megy végig, és a depóba ér vissza.",
    ],
    theorems: [
      {
        statement:
          "Ha van Hamilton-kör, akkor bármely $k$ csúcsot kitörölve a maradék legfeljebb $k$ darabra eshet szét (Hamilton-útnál legfeljebb $k+1$ darabra).",
        intuition:
          "Ezt csak **kizárásra** használjuk. Ha kiveszek pár csúcsot, és a gráf túl sok külön szigetre esik szét, akkor biztos NINCS Hamilton-kör. Példa: egy 3-lábú csillag közepét kivenni 3 szigetet ad — túl sok — tehát nincs Hamilton-kör.",
      },
      {
        statement:
          "[[ore|Ore tétele]]: ha a gráf egyszerű és legalább 3 csúcsú, és bármely két össze NEM kötött csúcs fokainak összege legalább $n$, akkor van Hamilton-kör.",
        intuition:
          "Ha minden csúcsnak „sok barátja” van, akkor mindig található olyan körutazás, ami mindenkit egyszer érint. Ez csak elégséges: lehet Hamilton-kör akkor is, ha a feltétel nem teljesül.",
      },
      {
        statement:
          "[[dirac|Dirac tétele]]: ha a gráf egyszerű, legalább 3 csúcsú, és minden csúcsnak legalább $n/2$ szomszédja van, akkor van Hamilton-kör.",
        intuition:
          "Ez Ore egyszerűbb változata: ha mindenki legalább a társaság felét ismeri, akkor két idegen együttvéve is legalább $n$ ismerőst ad. A fele itt éles határ — egy hajszállal kevesebb már nem elég.",
      },
      {
        statement:
          "[[euler-tetel|Euler tétele]]: összefüggő gráfban Euler-körséta pontosan akkor van, ha minden csúcs foka páros; Euler-séta pontosan akkor, ha legfeljebb két páratlan fokú csúcs van.",
        intuition:
          "Ez **pontos recept** (nem csak „ha… akkor”): ránézel a fokokra, és azonnal tudod. 0 páratlan → ceruzával zárt vonal megy; pontosan 2 páratlan → nyitott vonal megy, az egyik páratlanból a másikba. (1 páratlan sosem lehet.)",
      },
      {
        statement:
          "[[hierholzer|Hierholzer módszere]]: páros fokoknál vaktában sétálva csak a kiinduló csúcsban tudsz elakadni, ott egy kört zárva. Ha maradt él, egy már bejárt csúcsnál újabb kört fűzel be — amíg minden él elfogy.",
        intuition:
          "Olyan, mint sok kis hurkot egymásba fűzni egyetlen nagy zárt vonallá. Ez bizonyítja, hogy páros fokoknál tényleg mindig össze tudjuk rakni az Euler-körsétát.",
      },
    ],
  },

  "04": {
    oralOpening:
      "A feladat egyszerű: fessem ki a csúcsokat úgy, hogy **két szomszéd sose legyen egyforma színű**, és a lehető **legkevesebb** színt használjam. Ez a legkevesebb szám a [[kromatikus-szam|kromatikus szám]], $\\chi(G)$. Gondolj térképre: a szomszédos országok ne legyenek egy színűek.\n\nA legfontosabb üzenet: ha találok egy **klikket** (olyan csúcscsoport, ahol mindenki mindenkivel szomszédos), annak minden tagja külön színt kér — ez a [[klikkszam|klikkszám]] $\\omega(G)$, és $\\chi \\ge \\omega$. De ez **nem fordítható meg**: háromszög nélkül is kellhet sok szín (ötszög!).\n\nUtána a [[moho-szinezes|mohó színezés]]: sorban haladva mindenki a legkisebb szabad színt kapja — gyors, de a sorrend számít. Két „jó” esetet nézek meg: az [[intervallumgraf|intervallumgráfokat]] és a [[paros-graf|páros gráfokat]].",
    definitionBodies: [
      "Egy színezés akkor jó, ha bármely két összekötött csúcs különböző színű. A [[kromatikus-szam|kromatikus szám]] $\\chi(G)$ azt mondja meg, hány szín kell ehhez a LEGKEVESEBB. Példa: térképen a szomszédos megyék ne legyenek egyforma színűek.",
      "A klikk olyan csúcscsapat, ahol MINDENKI mindenkivel szomszédos (mint egy társaság, ahol mindenki ismer mindenkit). A [[klikkszam|klikkszám]] $\\omega(G)$ a legnagyobb ilyen csapat mérete. Egy ilyen csapatban mindenki külön színt kér.",
      "A [[moho-szinezes|mohó színezés]] egyszerű ötlet: vedd a csúcsokat sorban, és mindegyiknek add a legkisebb színt (1, 2, 3, …), amit a már kifestett szomszédai közül senki nem visel. Gyors, de a végeredmény függ attól, milyen sorrendben haladsz.",
      "A [[delta-max-fok|Δ(G)]] a legnagyobb fokszám: a legtöbb éllel rendelkező csúcs élszáma. Ezért fontos: amikor egy csúcsot színezel, legfeljebb Δ szín lehet tiltott, tehát Δ+1 szín mindig elég.",
      "Az [[intervallumgraf|intervallumgráf]] olyan, mintha minden csúcs egy idősáv lenne (pl. egy gépen futó feladat kezdete–vége). Két csúcs akkor szomszédos, ha idősávjaik átfednek. Példa: két értekezlet ütközik, ha időben rácsatlakoznak egymásra.",
      "A [[paros-graf|páros gráf]] csúcsai két csapatba (A és B) oszthatók úgy, hogy minden él a két csapat KÖZÖTT fut, csapaton belül soha. Példa: dolgozók és gépek — él csak dolgozó és gép között van. Ilyenkor 2 szín elég.",
    ],
    theorems: [
      {
        statement:
          "Ha találsz egy $k$ tagú klikket (mindenki mindenkivel szomszédos), akkor legalább $k$ szín kell az egész gráfhoz: $\\chi(G) \\ge \\omega(G)$.",
        intuition:
          "Egy ilyen csapatban senki sem lehet egyforma a másikkal, ezért mindenkinek saját szín kell. Ha mutatsz egy 4 fős ilyen csapatot, biztos legalább 4 szín kell. Ez a leggyakoribb mód annak igazolására, hogy sok szín KELL.",
      },
      {
        statement:
          "Lehet, hogy nincs is háromszög a gráfban ($\\omega = 2$), mégis akármilyen sok szín kellhet. Vagyis a $\\chi \\ge \\omega$ becslés nem fordítható meg.",
        intuition:
          "Meglepő: a legkisebb példa az ötszög — nincs benne háromszög, de mégsem elég 2 szín, kell 3. Zykov ötletével akár 100 színt is kikényszeríthetsz úgy, hogy háromszög sehol sincs.",
      },
      {
        statement:
          "Bármely gráf kifesthető $\\Delta(G)+1$ színnel, ahol $\\Delta(G)$ a legnagyobb fokszám. A mohó színezés ennyivel mindig boldogul.",
        intuition:
          "Amikor egy csúcsot színezel, csak a szomszédai tilthatnak színt, azókból legfeljebb Δ darab van — tehát Δ+1 szín között biztos akad szabad. De ez gyenge korlát: egy csillagnál Δ óriási, mégis 2 szín elég.",
      },
      {
        statement:
          "Ha egy [[intervallumgraf|intervallumgráfot]] a sávok BAL végénél kezdve, balról jobbra haladva színezel mohón, akkor pont a lehető legkevesebb színt használod: $\\chi(G) = \\omega(G)$.",
        intuition:
          "Balól jobbra haladva, amikor egy sáv új színt kér, az összes korábbi színt egy-egy vele átfedő, korábban kezdődő sáv foglalta el — és ezek mind átfednek egy közös pontban. Ott tehát pont annyian torlódnak, ahány szín kell. Példa: ahány feladat egyszerre fut, annyi processzor kell.",
      },
      {
        statement:
          "Egy gráf pontosan akkor [[paros-graf|páros]] (2 színnel színezhető), ha nincs benne páratlan hosszú kör.",
        intuition:
          "Páros gráfban körbejárva mindig A és B között ugrálsz, így csak páros sok lépésben érsz vissza — páratlan kör nem fér bele. Az ötszög (páratlan) ezért nem páros, a hatszög (páros) viszont igen.",
      },
    ],
  },

  "05": {
    oralOpening:
      "Ebben a tételben négy „okos halmazt” tanulunk meg, két-két párban. Két élekről szól, két csúcsokról. Példa: egy táncparketten a [[parositas|párosítás]] az, ahogy emberek párba állnak úgy, hogy senki ne legyen két párban egyszerre. A végén [[gallai|Gallai tétele]] két szép összeadást mond: a halmazok mérete mindig szépen kiadja a csúcsok számát.",
    definitionBodies: [
      "A [[parositas|párosítás]] olyan élek halmaza, ahol semelyik két élnek nincs közös végpontja — mint a táncpárok, ahol mindenki legfeljebb egy partnerrel van. $\\nu(G)$ a legösszebővebb ilyen párosítás mérete (a legtöbb pár). Fontos: ez a LEGNAGYOBB méretű, nem csak olyan, amihez már nem lehet újat hozzátenni.",
      "A [[ellefogas|lefogó élhalmaz]] olyan élek halmaza, amely minden csúcsot „leér”: minden csúcsból indul belőle él. $\\varrho(G)$ a legkevesebb ilyen él. Példa: minimális kábelezés, hogy minden ház legalább egy kábelt kapjon. Csak akkor van értelme, ha nincs magányos (izolált) csúcs, mert ahhoz nem vezet él.",
      "A [[fuggetlen-ponthalmaz|független ponthalmaz]] olyan csúcsok halmaza, amelyek között egyetlen él sem fut — semelyik kettő nem szomszéd. $\\alpha(G)$ a legtöbb ilyen csúcs. Példa: ülőrend, ahol senki nem ül a haragosa mellé.",
      "A [[lefogo-ponthalmaz|lefogó ponthalmaz]] olyan csúcsok halmaza, amely minden élhez hozzér legalább az egyik végénél. $\\tau(G)$ a legkevesebb ilyen csúcs. Példa: legkevesebb őr, hogy minden folyosó (él) legalább egyik végén álljon valaki.",
    ],
    theorems: [
      {
        statement:
          "Egy csúcshalmaz pontosan akkor [[lefogo-ponthalmaz|lefogó]], ha a maradék csúcsok [[fuggetlen-ponthalmaz|függetlenek]]. Vagyis a kettő ugyanannak az éremnek a két oldala.",
        intuition:
          "Ha az őrseregbe nem választott csúcsok között lenne él, az az él őrizetlen maradna. Tehát a kihagyottak biztosan függetlenek.",
      },
      {
        statement:
          "Mindig igaz: $\\nu(G) \\le \\tau(G)$ és $\\alpha(G) \\le \\varrho(G)$. De ezek nem mindig egyenlőek.",
        intuition:
          "Egy párosítás minden éléhez külön lefogó csúcs kell (hisz az éleknek nincs közös végpontjuk), ezért a lefogáshoz legalább annyi csúcs kell. Példa az egyenlőtlenségre: a háromszögnél $\\nu = 1$, de $\\tau = 2$.",
      },
      {
        statement:
          "[[gallai|Gallai tétele]]: $\\alpha(G) + \\tau(G) = n$ minden gráfra. Ha nincs magányos csúcs, akkor $\\nu(G) + \\varrho(G) = n$ is igaz.",
        intuition:
          "Két szép egyenleg: a csúcsokat úgy osztjuk független és lefogó részre, hogy összesen $n$ legyen. Ha az egyiket tudod, a másik azonnal kijön kivonással.",
      },
    ],
  },

  "06": {
    oralOpening:
      "Ennek a tételnek a szíve a [[javitout|javítóút]]. Képzeld el, hogy A oldalon emberek, B oldalon munkák vannak, és párba akarjuk állítani őket. Ha valaki kimaradt, keresünk egy okos láncot (javítóút), amely mentén átrendezzük a párokat úgy, hogy eggyel többen kapjanak munkát. Ha már nincs ilyen lánc, készen vagyunk: a párosítás a lehető legnagyobb. Ebből a gondolatból jön [[konig|Kőnig]], [[hall|Hall]] és [[frobenius|Frobenius]] tétele.",
    definitionBodies: [
      "A [[parositas|párosítás]] olyan élek halmaza, ahol senkinek nincs két partnere — mindenki legfeljebb egy párban van. Egy csúcs **szabad**, ha még nincs párja. A-t lefedő párosítás: a bal oldal mindenkije kap párt. Teljes párosítás: mindenki kap párt, mindkét oldalon.",
      "A [[javitout|javítóút]] egy okos cikcakk út: egy még pár nélküli A-beli embertől indul, és egy még pár nélküli B-beli munkában végződik. Felváltva lép: hol egy még nem használt élen, hol egy már meglévő páron. Ha ilyet találunk, a párokat mentén megcserélve eggyel többen kapnak párt.",
      "Az [[alternalo-ut|alternáló út]] majdnem ugyanaz, mint a javítóút, csak nem muszáj szabad B-beli csúcsban végződnie. Minden javítóút alternáló út, de nem minden alternáló út javítóút.",
      "Az [[szomszedsag|N(X)]] egy A-beli embercsoport összes lehetséges munkája: azok a B-beli csúcsok, amelyekhez a csoportból vezet él. Példa: ha 3 ember csak 2 munkát ismer összesen, akkor egyiküknek biztos nem jut.",
      "A javítóutas algoritmus: üres párosításból indulunk, és amíg találunk javítóutat (egy módosított BFS-sel), addig mentén cserélünk és eggyel növeljük a párok számát. Ha nincs több javítóút, készen vagyunk. Gyors: legfeljebb annyiszor cserélünk, ahány pár lehet.",
    ],
    theorems: [
      {
        statement:
          "Ha már nincs javítóút, akkor a párosítás a lehető legnagyobb. Ráadásul ekkor találunk egy ugyanakkora méretű 'lefogó őrsereget' (lefogó ponthalmazt) is.",
        intuition:
          "A 'nincs több javítóút' egyben bizonyíték is: a megálláskor kapott egyenlő méretű lefogó halmaz garantálja, hogy több párt már nem lehet csinálni.",
        proofSketch: [
          "Megálláskor nézzük meg, mely csúcsok érhetők el alternáló úton a szabad A-beli csúcsokból.",
          "Ezekből összeállítható egy lefogó ponthalmaz X = A₃ ∪ B₂, amely minden élt lefog.",
          "X pont annyi csúcsból áll, ahány él van M-ben, ezért |X| = |M|. Mivel ν ≤ τ mindig, ebből M maximális.",
        ],
      },
      {
        statement:
          "[[konig|Kőnig tétele]]: páros gráfban a legtöbb pár száma ($\\nu$) egyenlő a legkevesebb lefogó csúcs számával ($\\tau$).",
        intuition:
          "Általános gráfban csak annyi igaz, hogy $\\nu \\le \\tau$ (háromszögben 1 < 2). De páros gráfban pontosan egyenlőek — ez Kőnig különlegessége.",
        proofSketch: [
          "Az előző tételből: $|M| \\le \\nu \\le \\tau \\le |X| = |M|$.",
          "A lánc végén mindenütt egyenlőségnek kell állnia, ezért $\\nu = \\tau$.",
        ],
      },
      {
        statement:
          "[[hall|Hall tétele]]: a bal oldal (A) mindenkije pontosan akkor kaphat párt, ha bármely A-beli csoportnak legalább annyi lehetséges párja van, mint ahányan a csoportban vannak.",
        intuition:
          "Ha egy csoport túl szűk választékból válogat (kevesebb munka, mint ember), akkor valaki biztos kimarad. Ha sosem szűk, mindenki kaphat párt.",
        proofSketch: [
          "Szükséges: ha mindenki külön párt kap, a csoportnak legalább annyi szomszédja van, mint ahány tagja.",
          "Elégséges: futtassuk a javítóutas algoritmust. Ha valaki mégis kimaradna, épp az őt tartalmazó csoport sértené a feltételt — ellentmondás.",
        ],
      },
      {
        statement:
          "[[frobenius|Frobenius tétele]]: teljes párosítás (mindenki kap párt mindkét oldalon) pontosan akkor van, ha a két oldal egyenlő nagy és teljesül a Hall-feltétel.",
        intuition:
          "Ez Hall tétele kicsit szigorítva: ha a két oldal egyforma méretű, akkor 'A mindenkije kap párt' automatikusan azt is jelenti, hogy 'B mindenkije is kap'.",
        proofSketch: [
          "Szükséges: teljes párosítás esetén nyilván |A| = |B|, és Hall is teljesül.",
          "Elégséges: Hallból van A-t lefedő párosítás, és mivel |A| = |B|, ez B-t is lefedi — tehát teljes.",
        ],
      },
      {
        statement:
          "Következmény: ha egy páros gráfban minden csúcs foka ugyanaz a $d \\ge 1$, akkor mindig van teljes párosítás.",
        intuition:
          "Az egyenletes fokszám miatt egyik oldal sem tud túl szűk lenni, ezért Hall feltétele magától teljesül. Ezt használjuk a 7. tétel élszínezésénél.",
        proofSketch: [
          "Éleket számolva $|E| = d|A| = d|B|$, ezért $|A| = |B|$.",
          "Bármely $X \\subseteq A$-ból $d|X|$ él indul, és N(X) csúcsaira $\\le d$ él illeszkedhet, így $|X| \\le |N(X)|$.",
          "Hall és $|A| = |B|$ teljesül, ezért Frobenius szerint van teljes párosítás.",
        ],
      },
    ],
  },

  "07": {
    oralOpening:
      "Ez a tétel arról szól, hogyan lehet az éleket időpontokra/színekre osztani. Először megmutatjuk, hogy egy kiegyensúlyozott páros gráfban mindig van teljes párosítás. Utána ezt ismételgetjük: kiválasztunk egy teljes párosítást, kiszínezzük, töröljük. Így páros gráfban pontosan annyi szín kell, mint a legnagyobb fok: $\\chi_e(G)=\\Delta(G)$.",
    definitionBodies: [
      "A $d$-reguláris páros gráf olyan kétoldalú gráf, ahol minden csúcsból pontosan d él indul. Teljes párosítás: minden csúcs pontosan egy párt kap. Gondolj osztályokra és tanárokra: egy kiválasztott idősávban mindenki legfeljebb egyszer szerepel.",
      "Az [[elszinezes|élszínezés]] nem a pontokat, hanem az éleket színezi. A szabály: ha két él ugyanahhoz a csúcshoz ér, nem lehetnek azonos színűek. Órarendben ez azt jelenti: egy tanárnak vagy osztálynak nem lehet két órája ugyanabban az idősávban.",
      "$\\chi_e(G)$ azt mondja meg, hány szín/idősáv kell minimum. Nem az érdekel, hogy valahogy kiszínezhető-e sok színnel, hanem hogy mi a legkevesebb elégséges színszám.",
      "$\\Delta(G)$ a legnagyobb fok. Ha egy csúcsból például 5 él indul, akkor ez az 5 él mind külön színt kér, mert mind ugyanott találkoznak. Ezért $\\Delta(G)$ mindig alsó korlát. Az azonos színű élek párosítást alkotnak.",
    ],
    theorems: [
      {
        statement:
          "Ha egy páros gráf minden csúcsa pontosan d fokú és $d\\ge1$, akkor van benne teljes párosítás.",
        intuition:
          "A gráf két oldala ugyanannyira van „terhelve”, ezért nem tud az egyik oldal elfogyni a másik előtt. Hall feltétele pontosan ezt méri.",
        proofSketch: [
          "Balról számolva $|E|=d|A|$, jobbról számolva $|E|=d|B|$, ezért $|A|=|B|$.",
          "Bármely $X\\subseteq A$ halmazból $d|X|$ él indul. Ezek csak $N(X)$ csúcsaiba mehetnek, és egy ilyen csúcs legfeljebb d élt fogadhat.",
          "Ezért $d|X|\\le d|N(X)|$, tehát $|X|\\le |N(X)|$. Hall/Frobenius miatt van teljes párosítás.",
        ],
      },
      {
        statement:
          "Mindig igaz: $\\Delta(G)\\le\\chi_e(G)$. Egy élszínezés ugyanaz, mint az élek párosításokra bontása.",
        intuition:
          "Egy nagy fokú csúcsnál sok él fut össze. Ezek nem osztozhatnak színen, ezért már ott látszik, mennyi szín biztosan kell.",
        proofSketch: [
          "Válassz egy $\\Delta(G)$ fokú csúcsot. Az összes ráilleszkedő él páronként szomszédos.",
          "Páronként szomszédos élek külön színt kapnak, ezért legalább $\\Delta(G)$ szín kell.",
          "Azonos színű élek nem találkoznak, tehát párosítást alkotnak; ha pedig párosításokra bontjuk az éleket, azok színek lehetnek.",
        ],
      },
      {
        statement:
          "[[vizing|Vizing tétele]]: egyszerű gráfban legfeljebb egy színnel kell több a legnagyobb foknál: $\\chi_e(G)\\le\\Delta(G)+1$.",
        intuition:
          "Általános egyszerű gráfban két eset van: vagy elég $\\Delta$, vagy kell még egy plusz szín. A háromszög a plusz egyes példa: $\\Delta=2$, de 3 élhez 3 szín kell.",
        proofSketch: [
          "A bizonyítást nem kell tudni.",
          "Amit pontosan kell mondani: egyszerű gráfra szól, és az alsó korláttal együtt csak $\\Delta$ vagy $\\Delta+1$ lehet az élkromatikus szám.",
        ],
      },
      {
        statement:
          "[[konig-elszinezes|Kőnig élszínezési tétele]]: páros gráfban pontosan $\\Delta(G)$ szín elég, tehát $\\chi_e(G)=\\Delta(G)$.",
        intuition:
          "Páros gráfban az éleket szépen párosításokra lehet szeletelni. Egy szelet = egy szín. A reguláris esetben minden szelet teljes párosítás.",
        proofSketch: [
          "Reguláris eset: keresünk egy teljes párosítást, kiszínezzük 1-es színnel, töröljük. Minden csúcs egy élt veszít, ezért a maradék megint reguláris.",
          "Ezt ismételjük $\\Delta$ alkalommal. Így az összes él $\\Delta$ párosításba kerül, tehát $\\Delta$ szín elég.",
          "Nem reguláris eset: kiegészítjük $\\Delta$-reguláris páros gráffá, kiszínezzük azt, majd csak az eredeti éleket tartjuk meg. Az alsó korláttal együtt pontosan $\\chi_e=\\Delta$.",
        ],
      },
    ],
  },

  "08": {
    oralOpening:
      "Képzelj el egy vízvezeték- vagy úthálózatot: a [[halozat|hálózat]] csövekből áll, mindegyiknek van egy maximális áteresztő képessége (kapacitás). Egy s **forrásból** szeretnénk minél több vizet eljuttatni egy t **nyelőbe**. A kérdés: mennyi az, ami egyszerre átfér? A válasz mindig a **legszűkebb keresztmetszet** (a minőségi gát), és pont ezt mondja ki a [[ford-fulkerson|Ford–Fulkerson tétel]]: a legtöbb átküldhető folyam = a legolcsóbb elvágás (vágás) mérete.",
    definitionBodies: [
      "A [[halozat|hálózat]] egy irányított gráf, ahol minden élnek van egy kapacitása (mennyi fér át rajta), és ki van jelölve egy s forrás (termelő) és egy t nyelő (fogyasztó). Példa: csőhálózat egy víztorony és egy gyár között.",
      "A [[folyam|folyam]] azt mondja meg, melyik élen mennyi anyag folyik épp. Két szabály van: (1) egy élen nem mehet át több a kapacitásánál; (2) minden belső csúcsnál annyi foly be, amennyi ki — semmi nem tűnik el és nem keletkezik. A folyam értéke (m_f) az, amennyi nettó kilép a forrásból.",
      "Az [[st-vagas|st-vágás]] a csúcsok kettéosztása egy s-oldali (X) és egy t-oldali részre, úgy hogy s az egyik, t a másik oldalon van. Képzeld el, mintha kettevágnád a hálózatot egy vonallal s és t között.",
      "A vágás kapacitása, c(X), az X-oldalról a t-oldalra ÁTLÉPŐ élek kapacitásának összege. Fontos: csak az előre (kifelé) menő élek számítanak. Ez olyan, mint kiszámolni, hány egércsapdát kell az átjárókra rakni — csak a kifelé vezetőkre.",
      "A [[maradekhalozat|maradékhálózat]] azt könyveli, hol lehet még többet küldeni (előreél = még van szabad hely), és hol lehet korábbi folyamot visszavonni (visszaél). A javítóút egy olyan s→t út ebben, amin még lehet folyamot növelni.",
    ],
    theorems: [
      {
        statement:
          "Bármennyit is küldesz, sosem mehet át több, mint amennyi egy tetszőleges elvágáson (vágáson) átfér: m_f ≤ c(X).",
        intuition:
          "A folyamnak át kell jutnia a vágás vonalán. Ott legfeljebb annyi fér át, amennyi a kifelé menő csövek összkapacitása. Vagyis a leggyengébb láncszem határoz.",
      },
      {
        statement:
          "A javítóutas módszer: amíg találsz a maradékhálózatban egy s→t utat, amin még fér több, növeld rajta a folyamot a legszűkebb hely mértékével. Ha már nincs ilyen út, kész.",
        intuition:
          "A visszaél a trükk: ha korábban rossz felé küldtél vizet, a visszaél engedélyezi, hogy meggondold magad és máshova irányítsd. A 2. interaktív ábra pont ezt mutatja.",
      },
      {
        statement:
          "[[ford-fulkerson|Ford–Fulkerson tétel]]: a legtöbb átküldhető folyam pontosan annyi, mint a legolcsóbb (minimális) vágás kapacitása. Max folyam = min vágás.",
        intuition:
          "Két feladat — a legtöbbet küldeni és a legolcsóbban elvágni — ugyanazt a számot adja. Amikor az algoritmus megáll, az el nem érhető rész határa egyből kiadja a legolcsóbb vágást.",
      },
      {
        statement:
          "[[edmonds-karp|Edmonds–Karp]]: ha mindig a legrövidebb (legkevesebb élű) javítóutat választod (BFS-sel), akkor az algoritmus gyorsan, polinomiális lépésszámban befejeződik.",
        intuition:
          "Ha rosszul válogatod az utakat, sokáig elhúzódhat. A „mindig a legrövidebb” szabály garantálja, hogy gyors marad.",
      },
      {
        statement:
          "[[egeszertekusegi-lemma|Egészértékűségi lemma]]: ha minden kapacitás egész szám, akkor van egész értékű maximális folyam is, és az algoritmus pont ilyet talál.",
        intuition:
          "Egész csőkapacitásoknál a megoldás is megvalósítható egész „csomagokkal”. Ezért lehet folyammal utak létezését (9. tétel) eldönteni.",
      },
    ],
  },

  "09": {
    oralOpening:
      "A tétel azt magyarázza, hogyan lehet több egymástól független utat találni két csúcs között. A kulcsötlet: ezt [[maximalis-folyam|maximális folyamként]] is meg lehet oldani.",
    definitionBodies: [
      "[[eldiszjunkt|Éldiszjunkt]] utak nem használnak közös élt. [[pontdiszjunkt|Pontdiszjunkt]] utak még erősebbek: s-en és t-n kívül közös csúcsuk sincs. Példa: két út használhat külön utcákat, de ha ugyanazon a körforgalmon mennek át, akkor nem pontdiszjunktak.",
      "Egy utakat lefogó élhalmaz olyan élkészlet, amelyet ha törlünk, megszűnik minden s-ből t-be vezető út. Példa: ha minden út átmegy valamelyik kiválasztott hídon, akkor ezek a hidak lefogják az utakat.",
      "Egy utakat lefogó csúcshalmaz ugyanez csúcsokra: ha ezeket a csúcsokat töröljük, s és t már nem érhető el egymásból. s és t magát nem számoljuk bele.",
      "$\\lambda_G(s,t)$ azt mondja meg, legfeljebb hány éldiszjunkt s→t út fér el egyszerre a gráfban. Ez az élek szerinti „független útvonalak” száma.",
      "$\\kappa_G(s,t)$ azt mondja meg, legfeljebb hány pontdiszjunkt s→t út fér el. Ez szigorúbb, ezért általában kisebb vagy egyenlő, mint $\\lambda_G(s,t)$.",
    ],
    theorems: [
      {
        statement:
          "A több forrás/nyelő, irányítatlan él és pontkapacitás mind visszavezethető sima maxfolyam-feladatra. Nem új algoritmus kell, csak ügyesen át kell rajzolni a hálózatot.",
        intuition:
          "Példa: több forráshoz berakunk egy közös szuper-forrást, és máris egyforrásos feladatot kaptunk.",
      },
      {
        statement:
          "Ha van egy 0/1 értékű, d nagyságú folyam s-ből t-be, akkor ebből ki lehet olvasni d darab éldiszjunkt utat.",
        intuition:
          "Ahol 1 egység folyam megy, az olyan, mint egy kijelölt útvonal. Ezeket sorban lefejtjük.",
      },
      {
        statement:
          "[[menger|Menger tétele]] éldiszjunkt utakra: k éldiszjunkt út létezik pontosan akkor, ha nincs k-nál kisebb lefogó élhalmaz. Folyamos nyelven: egységkapacitásokkal a max folyam legalább k.",
        intuition:
          "Ha sok külön út van, sok helyen kell elvágni a hálózatot. Ha kevés helyen el lehet vágni, akkor nem lehet sok független út.",
      },
      {
        statement:
          "Pontdiszjunkt utaknál ugyanez az ötlet működik, csak csúcsokra. A csúcsokat pont-széthúzással élekké alakítjuk, és így folyamos feladattá válik.",
        intuition:
          "Egy csúcsot kettévágunk bejáratra és kijáratra; a köztük lévő él kapacitása szabja meg, hány út mehet át rajta.",
      },
      {
        statement:
          "A min-max alak lényege: maximális diszjunkt útszám = minimális lefogó halmaz mérete.",
        intuition:
          "Vizsgán ezt két oldalról mutatod: adsz k külön utat, és adsz k darabos lefogó halmazt. Ekkor a válasz pontosan k.",
      },
    ],
  },

  "10": {
    oralOpening:
      "Ez a tétel ugyanazt a hálózatos gondolatot viszi tovább: mennyire marad egy gráf összekötve hibák után, és hogyan építünk olcsó összekötő vázat Kruskallal.",
    definitionBodies: [
      "A gráf k-szorosan élösszefüggő, ha akár k−1 él kiesése után is egyben marad. Példa: ha egy úthálózat egy útlezárást még kibír, akkor legalább 2-szeresen élösszefüggő lehet.",
      "A gráf k-szorosan pontösszefüggő, ha akár k−1 csúcs törlése után is összefüggő marad. Ez erősebb feltétel, mert csúcs törlése az összes hozzá tartozó élt is törli.",
      "$\\lambda(G)$ az élösszefüggőségi szám: azt méri, hány élhibát bír el a gráf biztosan.",
      "$\\kappa(G)$ a pontösszefüggőségi szám: azt méri, hány csúcshibát bír el a gráf biztosan.",
      "A minimális összsúlyú feszítőfa olyan összekötő váz, amely minden csúcsot elér, nincs benne kör, és az összköltsége a lehető legkisebb. Példa: legolcsóbb kábelezés minden város között.",
    ],
    theorems: [
      {
        statement:
          "Menger globális változata: egy gráf akkor k-szorosan él- vagy pontösszefüggő, ha bármely két csúcs között van k megfelelően független út.",
        intuition:
          "A hálózat megbízhatóságát úgy értjük meg, hogy két tetszőleges pont között hány tartalék útvonal van.",
      },
      {
        statement:
          "Mindig igaz: $\\kappa(G) \\le \\lambda(G)$. Ha a gráf sok csúcstörlést kibír, akkor legalább ennyi éltörlést is kibír.",
        intuition:
          "Csúcsot törölni nagyobb rombolás, mint egyetlen élt törölni, mert a csúccsal együtt több él is eltűnhet.",
      },
      {
        statement:
          "[[kruskal|Kruskal algoritmusa]] mindig a legolcsóbb olyan élt veszi be, amely nem zár kört. A végén minimális összsúlyú feszítőfát kapunk.",
        intuition:
          "Példa: mindig a legolcsóbb kábelt választod, de ha az csak felesleges kört csinálna, kihagyod.",
      },
      {
        statement:
          "A $\\lambda(G)$ és $\\kappa(G)$ kiszámítása nem nyers próbálgatással történik, hanem Menger miatt diszjunkt utakra és folyamokra vezethető vissza.",
        intuition:
          "Nem kell minden lehetséges törlést végignézni; elég okosan maxfolyam-problémákat megoldani.",
      },
    ],
  },
};

export function getSimpleTopic(id: string): SimpleTopicContent | undefined {
  return simpleTopics[id];
}
