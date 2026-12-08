// =============================================================
//  DATA VÁNOČNÍ DOVOLENÉ – tady se upravuje obsah stránky.
//  Časy piš ve tvaru "2026-12-21T06:00". Body trasy jdou popořadě:
//  night: true = tam se spí, via: true = jen průjezd (kvůli trase).
// =============================================================

window.TRIP = {
  title: "Vánoce v Algarve 2026",
  subtitle: "Tavira · Quinta da Janela Azul · 23. 12. – 1. 1.",
  dates: { from: "2026-12-21", to: "2027-01-02" },

  // SHA-256 společného hesla (výchozí heslo: vanoce2026). Jak změnit – viz README.
  passwordHash: "abc8058328cef796b92db9e54aca1270462d04e20e93cbb262485dc2c12960b6",

  stay: {
    name: "Quinta da Janela Azul – Casa Figo e Amêndoa",
    address: "Tavira, 8800-202, Portugalsko",
    lat: 37.1530, lng: -7.6517,           // poloha z mapy Airbnb (± pár set metrů)
    checkIn: "2026-12-23T16:00",
    checkOut: "2027-01-01T11:00",
    link: "https://www.airbnb.cz/rooms/788947714441471816",
    photo: "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/2f0c11c5-b1b0-4b61-882a-b5b5228c1075.jpeg?im_w=1200",
    gallery: [
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/2f0c11c5-b1b0-4b61-882a-b5b5228c1075.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/263d96a1-4b3d-49bb-bff4-f90c719badea.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6Nzg4OTQ3NzE0NDQxNDcxODE2/original/c26d54de-9a7c-41a0-b4bc-4086f65fdf24.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6Nzg4OTQ3NzE0NDQxNDcxODE2/original/33f71640-56c1-477f-9e4d-6c1cfa1cea5f.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/c79f0a88-0c4f-415e-a1e4-3faf0cdea22d.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/cd82cd8b-2084-44a2-9cf2-7a0b86daf530.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/b1343d33-29cd-41f8-a5c0-24a2db4a8264.jpeg?im_w=960",
      "https://a0.muscache.com/im/pictures/miso/Hosting-788947714441471816/original/b76c4e98-63ef-4a75-a09a-6beac13ecdf6.jpeg?im_w=960",
    ],
    facts: [
      ["Ložnice", "4 (2 + 2 ve dvou domech)"],
      ["Koupelny", "2"],
      ["Bazén", "společný, 15 m"],
      ["Parkování", "soukromé"],
      ["Psi", "povoleni"],
    ],
    notes: [
      "Casa Figo je v přízemí, Casa Amêndoa nahoře po schodech. Každá má kuchyňku a dvorek s grilem.",
      "Společná jídelna pro 18 lidí a prádelna s pračkou.",
      "Klíče jsou v uzamykatelné schránce. Pokyny ke vstupu a Wi-Fi pošle Airbnb 48 h před příjezdem.",
      "Check-out 1. 1. do 11:00. Zavazadla tam můžou zůstat do 14:00.",
      "Plážové osušky neposkytují, vezměte si vlastní.",
      "Pláž Cabanas 3,5 km · centrum Taviry 3,5 km · supermarket 2 km.",
      "Psi musí být v areálu vždy na vodítku a venčit se chodí mimo areál.",
      "Noční klid je od 23:00 do 7:00. Večírky jsou zakázané, a to platí i na Silvestra.",
      "Wi-Fi jde přes satelit, takže na streamování stačí, ale nečekejte optiku. Topí se klimatizací.",
      "Mezi prosincem a dubnem lezou z borovic housenky bourovce (processionary). Pro psy jsou nebezpečné, k jejich hnízdům a řadám psy nepouštět.",
    ],
    // Upozornění nahoře v kartě
    alerts: [],
    // Co se platí na místě / mimo cenu Airbnb
    onSite: [
      ["Ubytování", "zaplacené přes Airbnb", null],
      ["Psi (4)", "poplatek za psy", 70],
      ["Turistická taxa", "Tavira ji podle přehledu z léta 2026 nevybírá – ověřit u hostitele", 0],
      ["Parkování", "zdarma na pozemku", 0],
    ],
  },

  // Kam na kávu, jídlo a nákup. Kavárny = výběr z průvodce European Coffee Trip (europeancoffeetrip.com).
  // g = hodnocení z Google Maps [hvězdy, počet hodnocení], stav k 8. 12. 2026
  places: {
    cafes: [
      { name: "THE TABLE Coffee @ NŌMA", g: [4.6, 234], where: "Tavira", addr: "R. 1º de Maio 39", hours: "denně 9–13", note: "Výběrová káva a vlastní kvásek. Psi vítáni.", src: "ECT" },
      { name: "Café Formosa", g: [4.9, 240], where: "Tavira", addr: "R. José Pires Padinha 180", hours: "st–pá 9–14, so–ne 9–15, po–út zavřeno", note: "Snídaně a obědy, domácí dorty, i rostlinné mléko.", src: "ECT" },
      { name: "Xisto", g: [4.9, 125], where: "Tavira", addr: "Av. Dr. Mateus Teixeira de Azevedo 48", hours: "čt–so 9–15, jinak zavřeno · bývá fronta, přijďte brzo", note: "Pekárna s kávou, pečivo a sendviče.", src: "ECT" },
      { name: "Spot Local", g: [4.9, 28], where: "Moncarapacho", addr: "Fornalha", hours: "pá–po 9–13, út–čt zavřeno", note: "Kousek od Taviry směrem na Olhão. Psi vítáni, venkovní posezení.", src: "ECT" },
      { name: "Café Tinto", g: [5.0, 437], where: "Olhão", addr: "R. Manuel Lopes Almeida 3A", hours: "", note: "Výběrová káva a obědy. Psi vítáni. Hodí se k sobotnímu trhu v Olhão.", src: "ECT" },
      { name: "Lahana", g: [4.6, 109], where: "Almancil (u Fara)", addr: "Buganvilia Plaza 10", hours: "denně 8:30–15", note: "Brunch a káva. Je to za Farem směrem k Quinta do Lago.", src: "ECT" },
      { name: "O Cofre", g: [4.7, 166], where: "Faro – staré město", addr: "Rua Conselheiro Bívar 54", hours: "", note: "Malé bistro ve starém Faru: snídaně, káva a libanonské jídlo.", src: "" },
      { name: "Yellow Bourbon", g: [4.3, 691], where: "Faro", addr: "R. Vasco da Gama 19", hours: "", note: "Specialty káva a brunch.", src: "" },
    ],
    food: [
      { name: "Mesa Farta", g: [4.9, 989], where: "Tavira", addr: "R. de Santo Estevão", note: "Moderní portugalská kuchyně z lokálních surovin, šéfkuchař João Viegas. Večeře út–so, v neděli oběd, v pondělí zavřeno. Rezervace nutná.", tag: "rezervovat" },
      { name: "Come na Gaveta", g: [4.6, 2676], where: "Tavira", addr: "Av. Dr. Mateus Teixeira de Azevedo 36", note: "Moderní petiscos, tedy malé talíře na sdílení.", tag: "rezervovat" },
      { name: "Nikita", g: [4.7, 605], where: "Tavira", addr: "R. Dr. Parreira 113", note: "Středomořská kuchyně se spoustou zeleniny.", tag: "rezervovat" },
      { name: "Cais do Gilão", g: [4.1, 350], where: "Tavira", addr: "R. José Pires Padinha 162", note: "Klasické mořské plody u řeky, ústřicová happy hour.", tag: "" },
      { name: "À Mesa", g: [4.5, 663], where: "Tavira", addr: "R. Álvaro de Campos 14", note: "Moderní i tradiční kuchyně, degustační menu, uvedená v průvodci Michelin. V pondělí a v neděli zavřeno.", tag: "rezervovat" },
      { name: "Restaurante Pedro", g: [4.3, 1540], where: "Cabanas de Tavira", addr: "R. Cap. Baptista Marçal 51", note: "Mořské plody za rozumné peníze, bývá plno.", tag: "" },
      { name: "Casa do Polvo Tasquinha", g: [4.3, 5385], where: "Santa Luzia", addr: "Av. Eng. Duarte Pacheco 8", note: "Vesnice chobotnic kousek od Taviry. Chobotnice na všechny způsoby.", tag: "" },
      { name: "Vila Adentro", g: [4.0, 2086], where: "Faro – staré město", addr: "Praça Dom Afonso III 17", note: "Regionální kuchyně v bývalé dílně na azulejos.", tag: "rezervovat" },
      { name: "Ostraria Lodo", g: [4.4, 1171], where: "Faro – staré město", addr: "Rua Conselheiro Bivar 55", note: "Ústřice a mořské plody.", tag: "rezervovat" },
      { name: "Epicur Wine Boutique & Food", g: [4.8, 487], where: "Faro – centrum", addr: "R. Alexandre Herculano 22A", note: "Vinný bar s degustačním menu a párováním vín. Večer od 18:00, v neděli zavřeno.", tag: "rezervovat" },
    ],
    shops: [
      { name: "Minipreço", where: "cca 2 km od ubytování", note: "Nejbližší malý supermarket (podle popisu na Airbnb)." },
      { name: "Lidl", where: "Tavira", note: "" },
      { name: "Pingo Doce", where: "Tavira", note: "" },
      { name: "Continente", where: "Tavira", note: "" },
      { name: "Mercado de Olhão", where: "Olhão", note: "Rybí a zelný trh u vody, nejživěji v sobotu dopoledne." },
    ],
    // Otevírací doba řetězců přes svátky. Platí pro celé Portugalsko podle loňska; 31. 12. a 1. 1. ověřte na místě.
    holidays: {
      cols: ["24. 12.", "25. 12.", "31. 12.", "1. 1."],
      rows: [
        ["Continente", "8–18", "zavřeno", "ověřit", "ověřit"],
        ["Pingo Doce", "do 18", "zavřeno", "do 20", "ověřit"],
        ["Lidl", "do 18", "zavřeno", "do 19", "zavřeno"],
        ["Mercadona", "do 18", "zavřeno", "do 18", "ověřit"],
      ],
      note: "25. 12. je v Portugalsku všechno zavřené, takže na Štědrý den nakupte do 18:00 i na Boží hod. Restaurace bývají 24. 12. večer a 25. 12. často zavřené nebo mají sváteční menu, na tyhle dny a na Silvestra rezervujte předem.",
    },
  },

  // Kde tankovat naftu – orientační ceny z prosince 2026, na dálnici bývá dráž.
  fuel: {
    countries: [
      ["Česko", "≈ 1,72 € (41,9 Kč)", "Teď jedna z nejlevnějších naft v EU díky snížené dani. Vyjet s plnou nádrží."],
      ["Německo", "dražší", "Jen dotankovat, ideálně mimo dálnici."],
      ["Rakousko", "≈ 2,05 €", "Drahé, netankovat."],
      ["Itálie", "dražší na dálnici", "Pokud je třeba, tak u výjezdu na pumpě se samoobsluhou (fai da te)."],
      ["Francie", "dražší na dálnici", "Tankovat u hypermarketů (Leclerc, Intermarché, Carrefour, Auchan) kousek od výjezdu, bývá to výrazně levnější než na dálnici."],
      ["Španělsko", "≈ 1,72 €", "Nejlevnější na trase. Tady natankovat plnou nádrž."],
      ["Portugalsko", "≈ 2,03 €", "Drahé. Na výlety v Taviře se vyplatí zajet do Ayamonte za hranicí (30 min)."],
    ],
    there: [
      "Plná nádrž doma před odjezdem.",
      "Cestou přes DE, AT a IT (Volvo), případně DE a CH (BMW) jen dotankovat na dojezd do Francie.",
      "Ve Francii tankovat u hypermarketu, ne na dálnici.",
      "Ve Španělsku plnou, nejlépe ve Valencii nebo před portugalskou hranicí kolem Huelvy či Ayamonte.",
    ],
    stay: "Během pobytu jezdit tankovat do Ayamonte ve Španělsku (cca 30 min od ubytování), dá se spojit s výletem do Castro Marim.",
    back: [
      "Plná nádrž ve Španělsku, ideálně u Ayamonte hned po odjezdu.",
      "Druhá plná ve Španělsku před francouzskou hranicí, kolem Bilbaa nebo San Sebastiánu.",
      "Ve Francii jen dotankovat u hypermarketu, abyste dojeli do Česka.",
      "Doma až v Česku.",
    ],
  },

  // Odhad nákladů na cestu tam i zpět (km z OSRM, mýto a známky odhad, ceny paliv prosinec 2026).
  costs: {
    eurCzk: 24.3,
    crews: {
      volvo: {
        fuel: "nafta", km: 6120, consumption: 7.0, price: 1.85,
        tolls: [
          ["Rakousko – 10denní e-známka", 13],
          ["Rakousko – mýto Brenner (A13)", 12],
          ["Itálie – mýto Brenner → Verona → Janov → Ventimiglia", 60],
          ["Francie – mýto tam (A8, A7, A9)", 90],
          ["Španělsko – AP-8 / AP-1 zpět", 20],
          ["Francie – mýto zpět (A63, A89, A36)", 85],
        ],
        nights: 4, nightPrice: 120,
        nightNote: "Tam St. Tropez a Valencie, zpět Bilbao a Francie (Beaune)",
      },
      bmw: {
        fuel: "nafta", km: 5900, consumption: 6.5, price: 1.85,
        tolls: [
          ["Švýcarsko – e-známka 40 CHF", 43],
          ["Francie – mýto tam (A40/A42, A7, A9)", 70],
          ["Španělsko – AP-8 / AP-1 zpět", 20],
          ["Francie – mýto zpět (A63, A89, A36)", 85],
        ],
        nights: 4, nightPrice: 130,
        nightNote: "Tam Lyon a Valencie, zpět Bilbao a Francie (Beaune); zpátky jedou ve třech s Terkou",
      },
    },
  },

  crews: [
    {
      id: "volvo", name: "Volvo", color: "#111111", casing: "#ffffff", car: "Volvo XC40 · černé",
      members: ["Tyna", "Téra"], dogs: ["Barney", "Benja"],
      there: [
        { label: "Záryby", lat: 50.2108, lng: 14.6467, at: "2026-12-21T06:00", timeNote: "ráno – čas upřesnit" },
        { label: "Brenner", lat: 47.0047, lng: 11.5060, via: true },
        { label: "Ventimiglia", lat: 43.7911, lng: 7.6080, via: true },
        { label: "St. Tropez", lat: 43.2727, lng: 6.6406, night: true },
        { label: "Valencie", lat: 39.4699, lng: -0.3763, night: true },
        { label: "Tavira", lat: 37.1530, lng: -7.6517 },
      ],
      back: [
        { label: "Tavira", lat: 37.1530, lng: -7.6517, at: "2027-01-01T10:00" },
        { label: "Bilbao", lat: 43.2630, lng: -2.9350, night: true },
        { label: "Beaune (návrh)", lat: 47.0260, lng: 4.8400, night: true },
        { label: "Záryby", lat: 50.2108, lng: 14.6467 },
      ],
      noteBack: "Zpátky za 3 dny: Tavira → Bilbao (1 020 km), Bilbao → Francie (cca 960 km) a pak domů (cca 970 km). Beaune v Burgundsku je jen návrh, vychází přesně na půl cesty z Bilbaa. Jiné místo kolem Dijonu bude fungovat stejně.",
      note: "Trasa vede přes Mnichov, Rakousko a Brenner do Itálie, kolem Verony a Janova na Ventimiglii a pak po francouzském pobřeží do St. Tropez. Švýcarsko vynechává. První den je to ale skoro 1 400 km a 16 h čistého řízení, se psy reálně 18 h i víc. Zvažte odjezd 20. 12. večer nebo přespání cestou, třeba u Verony.",
    },
    {
      id: "bmw", name: "BMW", color: "#9a9fa5", casing: "#2b3138", car: "BMW 525d · platingrau metallic",
      members: ["Tom", "Veru"], dogs: ["Floki", "Lexouš"],
      there: [
        { label: "České Budějovice", lat: 48.9745, lng: 14.4743, at: "2026-12-22T06:00", timeNote: "ráno – čas upřesnit" },
        { label: "Švýcarsko", lat: 47.3769, lng: 8.5417, via: true },
        { label: "Lyon", lat: 45.7640, lng: 4.8357, night: true },
        { label: "Valencie", lat: 39.4699, lng: -0.3763, night: true },
        { label: "Tavira", lat: 37.1530, lng: -7.6517 },
      ],
      back: [
        { label: "Tavira", lat: 37.1530, lng: -7.6517, at: "2027-01-01T10:00" },
        { label: "Bilbao", lat: 43.2630, lng: -2.9350, night: true },
        { label: "Beaune (návrh)", lat: 47.0260, lng: 4.8400, night: true },
        { label: "České Budějovice", lat: 48.9745, lng: 14.4743 },
      ],
      noteBack: "Zpátky za 3 dny: Tavira → Bilbao (1 020 km), Bilbao → Francie (cca 960 km) a pak domů (cca 970 km). Beaune v Burgundsku je jen návrh, vychází přesně na půl cesty z Bilbaa. Jiné místo kolem Dijonu bude fungovat stejně.",
      backExtra: ["Terka"],   // kdo se k posádce přidá na cestu zpět
      note: "Po Vánocích vyzvedne Terku na letišti ve Faru (cca 45 min od Taviry).",
    },
  ],

  // Kdo přiletí
  flyers: [
    {
      id: "terka", name: "Terka – letadlem", color: "#8a5cb8", members: ["Terka"],
      arrival: "", // sem "2026-12-27T14:30", až bude let
      arrivalNote: "hned po Vánocích, let zatím neznáme",
      airport: { label: "Letiště Faro", lat: 37.0144, lng: -7.9659 },
      pickup: "Tom a Veru (BMW)",
      back: "1. 1. autem s Tomem a Veru přes Bilbao",
    },
  ],

  // Výlety v okolí – type: "pláž" | "město" | "příroda" | "jídlo" | "výlet"
  // photo = soubor z Wikimedia Commons, credit = autor · licence
  trips: [
    // Kolem Taviry
    { name: "Tavira – staré město a hrad", photo: "Vista_Tavira.jpg", credit: "Panarria · CC BY-SA 3.0", type: "město", time: "5 min autem · 2–3 h", lat: 37.1258, lng: -7.6502,
      desc: "Římský most, hradby s výhledem na střechy a vánočně nasvícené náměstí." },
    { name: "Ilha de Tavira", photo: "Ilha_de_Tavira_2.JPG", credit: "Osvaldo Gago · CC BY-SA 3.0", type: "pláž", time: "15 min + loďka · půl dne", lat: 37.1196, lng: -7.6295,
      desc: "Dlouhá písečná pláž na ostrově, loďka jezdí z Quatro Águas. V zimě jezdí méně často, jízdní řád ověřte na místě." },
    { name: "Praia do Barril – hřbitov kotev", photo: "Praia_do_Barril.jpg", credit: "Alexmol · volné dílo", type: "příroda", time: "15 min · 2–3 h", lat: 37.0886, lng: -7.6627,
      desc: "Přes most a lagunu pěšky k pláži, kde leží stovky starých kotev po lovcích tuňáků." },
    { name: "Cacela Velha", photo: "Cacela_Velha_Fortress2.jpg", credit: "Marc Ryckaert · CC BY 2.5", type: "oceán", time: "15 min · 1–2 h", lat: 37.1574, lng: -7.5455,
      desc: "Bílá vesnička na útesu nad lagunou Ria Formosa, jeden z nejhezčích výhledů v Algarve. Ideální na západ slunce." },
    { name: "Castro Marim", photo: "Castelo_de_Castro_Marim_061.jpg", credit: "João Carvalho · CC BY-SA 3.0", type: "výlet", time: "25 min · půl dne", lat: 37.2181, lng: -7.4434,
      desc: "Hrad na kopci s výhledem přes solné bažiny do Španělska. Kousek odtud je přívoz do Ayamonte." },
    { name: "Olhão – trh a Faro", photo: "Mercado_de_Olhão_by_Juntas_1.jpg", credit: "Juntas · CC BY-SA 4.0", type: "město", time: "25–35 min · půl dne", lat: 37.0257, lng: -7.8414,
      desc: "Rybí trh u vody v Olhão, nejživěji v sobotu dopoledne. Dá se spojit se starým městem ve Faru a vyzvednutím Terky." },
    // Hory a vnitrozemí
    { name: "Rocha da Pena", photo: "Rocha_da_Pena.jpg", credit: "Martin from Tyrol · CC BY-SA 3.0", type: "hory", time: "50 min · půl dne", lat: 37.2509, lng: -8.1065,
      desc: "Vápencový hřbet v pohoří Serra do Caldeirão. Okružní stezka kolem 5 km s výhledem až na moře." },
    { name: "Querença a Fonte Benémola", photo: "Portugal_Querenca_Igreja_matriz.JPG", credit: "CTHOE · CC BY-SA 3.0", type: "hory", time: "45 min · půl dne", lat: 37.1990, lng: -7.9840,
      desc: "Horská vesnička s kostelíkem na náměstí a krátká procházka údolím s potokem. V zimě je tam klid a zeleno." },
    { name: "Mértola", photo: "Mértola,_na_margem_do_Guadiana.jpg", credit: "Raquel Rosa · CC BY-SA 4.0", type: "výlet", time: "1 h 15 · celý den", lat: 37.6405, lng: -7.6610,
      desc: "Bílé městečko na skále nad řekou Guadiana v Alentejo. Hrad, mešita přestavěná na kostel a krajina jako v Toskánsku." },
    { name: "Fóia – Monchique", photo: "Foia_175.jpg", credit: "RHaworth · CC BY-SA 3.0", type: "hory", time: "1 h 30 · celý den", lat: 37.3155, lng: -8.5946,
      desc: "Nejvyšší vrchol Algarve (902 m). Za jasna je odtud vidět pobřeží od Lagosu po Portimão. Dole lázně Caldas de Monchique." },
    { name: "Silves", photo: "Castelo_de_Silves_-_Algarve,_Portugal_-_11.03.2023.jpg", credit: "Bextrel · CC BY-SA 4.0", type: "město", time: "1 h · půl dne", lat: 37.1910, lng: -8.4382,
      desc: "Rudý maurský hrad nad bývalým hlavním městem Algarve. Hodí se spojit s Monchique." },
    // Útesy a oceán na západě
    { name: "Praia da Falésia", photo: "Falesia_Beach_seen_from_sea.JPG", credit: "Diana5cruz · CC BY-SA 4.0", type: "oceán", time: "45 min · 2–3 h", lat: 37.0900, lng: -8.1650,
      desc: "Kilometry pláže pod rudými a okrovými útesy. Nejhezčí je procházka po písku za odlivu." },
    { name: "Stezka sedmi údolí", photo: "Praia_de_Benagil_-_Portugal_🇵🇹_(53651979938).jpg", credit: "Vitor Oliveira · CC BY-SA 2.0", type: "oceán", time: "1 h · půl dne", lat: 37.0897, lng: -8.4126,
      desc: "Percurso dos Sete Vales Suspensos: 6 km po útesech z Praia da Marinha k majáku Alfanzina. Cestou vyhlídka nad jeskyní Benagil." },
    { name: "Algar Seco – Carvoeiro", photo: "Algar_Seco_rocks,_Carvoeiro,_Portugal_julesvernex2.jpg", credit: "Jules Verne Times Two · CC BY-SA 4.0", type: "oceán", time: "1 h · 1–2 h", lat: 37.0945, lng: -8.4614,
      desc: "Dřevěný chodník po útesech nad mořem, skalní okna a jeskyně. Krátké a velmi fotogenické." },
    { name: "Lagos a Ponta da Piedade", photo: "Ponta_da_Piedade_aerial_view.jpg", credit: "Arne Müseler · CC BY-SA 3.0 DE", type: "oceán", time: "1 h 15 · celý den", lat: 37.0806, lng: -8.6690,
      desc: "Skalní věže a oblouky nad tyrkysovou vodou, schody dolů k Praia do Camilo. Pak staré město Lagosu a večeře u přístavu." },
    { name: "Sagres a Cabo de São Vicente", photo: "SaoVicente.JPG", credit: "Husond · CC BY-SA 3.0", type: "oceán", time: "1 h 45 · celý den", lat: 37.0230, lng: -8.9967,
      desc: "Jihozápadní cíp Evropy: útesy padající do Atlantiku, maják a nejslavnější západ slunce v Portugalsku. Vezměte bundu, fouká." },
    { name: "Sevilla", photo: "Plaza_de_España_(Sevilla)_-_01.jpg", credit: "Carlos Delgado · CC BY-SA 4.0", type: "výlet", time: "2 h · celý den", lat: 37.3891, lng: -5.9845,
      desc: "Katedrála, Alcázar a vánoční trhy. Dobrý plán na den, kdy bude u moře hnusně." },
  ],

  // Výchozí položky checklistů. "shared" = společné, "psi" = pro všechny psy, ostatní podle id posádky.
  checklists: {
    shared: [
      "Vánoční dárky (každý ty svoje)",
      "Cukroví a vánočka",
      "Štědrovečerní večeře – kdo co veze/vaří?",
      "Plavky (společný bazén)",
      "Plážové osušky (ubytování je nedává)",
      "Stolní hry / karty",
      "Lékárnička",
      "Nákup na první den (supermarket 2 km)",
    ],
    psi: [
      "Psí pasy ×4 – platné očkování proti vzteklině",
      "Krmivo na celý pobyt + cestu",
      "Misky a voda na cestu",
      "Vodítka, postroje, pásy do auta",
      "Pelíšky / deky",
      "Sáčky na hovínka",
      "Antiparazitika (klíšťata, leishmanióza – poradit s veterinářem)",
      "Uklidňovadla na Silvestr (ohňostroje)",
      "Ručník na packy",
      "Kontakt na veterinu v Taviře",
    ],
    volvo: [
      "Doklady: OP/pas, řidičák, techničák, zelená karta",
      "Rakouská 10denní e-známka (asfinag.at) + mýto Brenner",
      "Karta na mýto (IT, FR, ES)",
      "2 reflexní vesty + trojúhelník",
      "Zimní pneu, případně řetězy (Alpy)",
      "Nocleh St. Tropez se psy – rezervace",
      "Nocleh Valencie se psy – rezervace",
      "Noclehy zpět: Bilbao + Francie (Beaune) – rezervace se psy",
      "Nabíječky + držák na mobil",
      "Svačiny a voda na cestu",
    ],
    bmw: [
      "Doklady: OP/pas, řidičák, techničák, zelená karta",
      "Švýcarská e-známka (40 CHF, platí do 31. 1. 2027)",
      "Crit'Air známka – Lyon má nízkoemisní zónu (objednat na certificat-air.gouv.fr)",
      "Karta na mýto (FR, ES)",
      "2 reflexní vesty + trojúhelník",
      "Zimní pneu, případně řetězy",
      "Nocleh Lyon se psy – rezervace",
      "Nocleh Valencie se psy – rezervace",
      "Noclehy zpět: Bilbao + Francie (Beaune) – rezervace se psy",
      "Místo v autě pro Terku + kufr na zpáteční cestu",
      "Nabíječky + držák na mobil",
      "Vysílačky (nabité + náhradní baterie)",
    ],
    terka: [
      "Koupit letenku do Fara",
      "Poslat Tomovi číslo letu a čas příletu",
      "Občanka / pas",
      "Zavazadlo – na zpáteční cestu se vejde do BMW?",
    ],
  },
};
