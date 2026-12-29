/* PROJEKTI
   Novi projekat: kopirajte cijeli blok od { do }, i zalijepite ga ispod.
   - id:       kratko ime bez razmaka i kvačica; ulazi u adresu (#zabljak)
   - podaci:   red koji vam ne treba slobodno obrišite
   - slike:    prva slika predstavlja projekat u pregledu.
               "velika" = puna verzija, "mala" = verzija za telefon (oko 900 px),
               "sirina" i "visina" = dimenzije velike slike u pikselima,
               pola: true = dvije takve slike stoje jedna pored druge */

const PROJEKTI = [
  {
    id: "zabljak",
    naziv: "Kompleks vikendica na Žabljaku",
    podaci: {
      "Kategorija": "Vikendice",
      "Lokacija": "Žabljak",
      "Godina": "2024",
      "Površina": "2 × 70 m²",
      "Status": "U izgradnji",
      "Uloga": "Arhitektura i vođenje faza glavnog projekta",
      "Renderi": "3A Studio"
    },
    opis: [
      "Zamislite vikendicu modernog dizajna koja se savršeno uklapa u divlju prirodu Žabljaka. Ovaj sofisticirani objekat je osmišljen iz čistih linija i minimalističkog izgleda, ali istovremeno koristi prirodne materijale kako bi se uklopio u okolinu.",
      "Fasada vikendice je obložena kombinacijom drveta i kamena, što odražava boje i teksture crnogorskih planina. Veliki panoramski prozori omogućavaju obilje prirodnog svjetla i pružaju impresivan pogled na okolni pejzaž.",
      "Ovaj sofisticirani dizajn vikendice pruža idealan balans između luksuza i prirodnog okruženja, omogućavajući savršen bijeg u mir i tišinu crnogorske divljine."
    ],
    slike: [
      { velika: "slike/zabljak/04.webp", mala: "slike/zabljak/04-m.webp", sirina: 1800, visina: 1800, opis: "Dvije vikendice s dvovodnim krovovima, planine u pozadini" },
      { velika: "slike/zabljak/02.webp", mala: "slike/zabljak/02-m.webp", sirina: 1080, visina: 1080, pola: true, opis: "Fasada od drveta i kamena s terasom" },
      { velika: "slike/zabljak/03.webp", mala: "slike/zabljak/03-m.webp", sirina: 1080, visina: 1080, pola: true, opis: "Zabati obje vikendice" },
      { velika: "slike/zabljak/01.webp", mala: "slike/zabljak/01-m.webp", sirina: 1800, visina: 1800, opis: "Pogled na vikendice s prilazne staze" },
      { velika: "slike/zabljak/05.webp", mala: "slike/zabljak/05-m.webp", sirina: 1800, visina: 1800, opis: "Bočna fasada, limeni krov i terasa" }
    ]
  },
  {
    id: "podgorica-150",
    naziv: "Mediteranska kuća u Podgorici",
    podaci: {
      "Kategorija": "Stambena kuća",
      "Lokacija": "Podgorica",
      "Godina": "2026",
      "Površina": "150 m²",
      "Status": "U izradi",
      "Uloga": "Arhitektura i vođenje faza za glavni projekat",
      "Renderi": "3A Studio"
    },
    opis: [
      "Prizemni porodični objekat urađen u mediteranskom stilu, s krovom od crijepa i svijetlom fasadom toplog tona.",
      "Stubovi i sokla obloženi su kamenom, a drvene škure u maslinastozelenoj boji daju kući prepoznatljiv karakter. Natkrivena terasa produžava dnevni boravak prema vrtu i pruža hlad tokom ljeta.",
      "Kuću okružuju popločane staze, travnjak i mediteransko bilje: lavanda, maslina i čempresi."
    ],
    slike: [
      { velika: "slike/podgorica-150/01.webp", mala: "slike/podgorica-150/01-m.webp", sirina: 1672, visina: 941, opis: "Prizemna kuća s natkrivenom terasom, kamenim stubovima i krovom od crijepa" },
      { velika: "slike/podgorica-150/02.webp", mala: "slike/podgorica-150/02-m.webp", sirina: 1672, visina: 941, opis: "Ulaz i terasa kuće, zelene škure i lavanda" },
      { velika: "slike/podgorica-150/03.webp", mala: "slike/podgorica-150/03-m.webp", sirina: 1672, visina: 941, opis: "Kuća na parceli, pogled iz vazduha" }
    ]
  },
  {
    id: "podgorica-210",
    naziv: "Porodična stambena kuća u Podgorici",
    podaci: {
      "Kategorija": "Stambena kuća",
      "Lokacija": "Podgorica",
      "Godina": "2024",
      "Površina": "210 m²",
      "Status": "U izradi",
      "Uloga": "Arhitektura i vođenje faza za glavni projekat",
      "Renderi": "3A Studio"
    },
    opis: [
      "Porodični objekat spratnosti P+1, svedenih kubičnih volumena i ravnog krova. Svijetla fasada kombinovana je s prirodnim kamenom i toplim tonovima drveta.",
      "Drvena pergola natkriva terasu na spratu, iznad garaže, i daje karakter ulaznoj fasadi. Visoki stakleni otvori protežu se kroz obje etaže i uvode dnevno svjetlo u unutrašnjost.",
      "Prema dvorištu se kuća otvara natkrivenom terasom u prizemlju i balkonom na spratu. Druga pergola, u vrtu, zaklanja prostor za sjedenje i ognjište."
    ],
    slike: [
      { velika: "slike/podgorica-210/01.webp", mala: "slike/podgorica-210/01-m.webp", sirina: 1672, visina: 941, opis: "Ulazna fasada s garažom i drvenom pergolom na spratu" },
      { velika: "slike/podgorica-210/02.webp", mala: "slike/podgorica-210/02-m.webp", sirina: 1672, visina: 941, opis: "Bočna fasada s dva čempresa" },
      { velika: "slike/podgorica-210/03.webp", mala: "slike/podgorica-210/03-m.webp", sirina: 1254, visina: 1254, opis: "Dvorišna fasada, pogled ispod vrtne pergole" }
    ]
  },
  {
    id: "tivat",
    naziv: "Porodična kuća u Tivtu",
    podaci: {
      "Kategorija": "Stambena kuća",
      "Lokacija": "Tivat",
      "Godina": "2025",
      "Površina": "170 m²",
      "Status": "U izradi",
      "Uloga": "Arhitektura i vođenje faza",
      "Renderi": "3A Studio"
    },
    opis: [
      "Mediteranska kuća u kojoj se susreću dva materijala: prizemlje obloženo kamenom i bijeli volumen sprata koji lebdi iznad njega. Kosi krov pokriven je mediteranskim crijepom.",
      "Velike staklene površine na obje etaže otvaraju kuću prema dvorištu i pune je prirodnim svjetlom. Na spratu ih uokviruju drvene lamele, koje bijeloj fasadi daju toplinu.",
      "Dnevni boravak se nastavlja na popločanu terasu s bazenom, okruženu maslinom, čempresom i lavandom. Granica između unutrašnjeg i spoljašnjeg prostora gotovo nestaje."
    ],
    slike: [
      { velika: "slike/tivat/01.webp", mala: "slike/tivat/01-m.webp", sirina: 1800, visina: 1199, opis: "Kuća s kamenim prizemljem i bijelim spratom, pogled preko bazena" },
      { velika: "slike/tivat/02.webp", mala: "slike/tivat/02-m.webp", sirina: 1536, visina: 2191, opis: "Terasa s bazenom, maslinom i lavandom ispred kuće" }
    ]
  },
  {
    id: "kamena-kuca",
    naziv: "Kamena kuća u blizini Podgorice",
    podaci: {
      "Kategorija": "Stambena kuća",
      "Lokacija": "Okolina Podgorice",
      "Godina": "2024",
      "Površina": "400 m²",
      "Status": "Idejno rješenje",
      "Uloga": "Arhitektura",
      "Renderi": "3A Studio"
    },
    opis: [
      "Kuća građena na snazi dva prirodna materijala: masivnih kamenih zidova i vidljive drvene konstrukcije. Strmi krovovi od tamnog lima i duboke strehe daju joj siluetu planinskog doma.",
      "Drveni lukovi natkrivaju ulazni trijem, terasu i balkon, pa se boravak napolju prirodno nastavlja na život u kući. Visoki lučni prozor propušta svjetlo duboko u unutrašnjost i uokviruje pogled na zelenilo.",
      "Srce kuće je dnevni boravak pune visine, pod otvorenim drvenim krovom, s kamenim kaminom u središtu. Drveno stepenište vodi na galeriju, s koje se sagledava cijeli prostor."
    ],
    slike: [
      { velika: "slike/kamena-kuca/01.webp", mala: "slike/kamena-kuca/01-m.webp", sirina: 1672, visina: 941, opis: "Kamena kuća s drvenom konstrukcijom, terasom i balkonom" },
      { velika: "slike/kamena-kuca/02.webp", mala: "slike/kamena-kuca/02-m.webp", sirina: 1672, visina: 941, opis: "Dnevni boravak pune visine s kaminom, lučnim prozorom i drvenim stepeništem" },
      { velika: "slike/kamena-kuca/03.webp", mala: "slike/kamena-kuca/03-m.webp", sirina: 1672, visina: 941, opis: "Ulazna strana kuće s natkrivenim trijemom" }
    ]
  },
  {
    id: "hala-mareza",
    naziv: "Hala na Marezi",
    podaci: {
      "Kategorija": "Poslovni objekat s magacinom",
      "Lokacija": "Podgorica",
      "Godina": "2024",
      "Površina": "900 m²",
      "Status": "U izradi",
      "Uloga": "Arhitektura i vođenje faza",
      "Renderi": "3A Studio"
    },
    opis: [
      "Montažna hala čelične konstrukcije, obložena sendvič panelima, objedinjuje poslovni i magacinski prostor. Jednostavan izduženi volumen završen je tankom crnom linijom krova.",
      "Ulaz je naglašen zastakljenim uglom u crnom okviru, uz zid od tamnog kamena i drvenu klupu. Tako poslovni dio dobija prepoznatljivo lice, jasno odvojeno od magacina.",
      "Trakasti prozori pri vrhu fasade osvjetljavaju unutrašnjost, a industrijska vrata na podužnoj strani omogućavaju direktan pristup vozilima. Oko objekta su organizovani saobraćajnica, parking i zeleni pojas s drvoredom."
    ],
    slike: [
      { velika: "slike/hala-mareza/01.webp", mala: "slike/hala-mareza/01-m.webp", sirina: 1800, visina: 1012, opis: "Zastakljeni ulazni ugao hale s crnim okvirom i kamenim zidom" },
      { velika: "slike/hala-mareza/02.webp", mala: "slike/hala-mareza/02-m.webp", sirina: 1800, visina: 1012, opis: "Pogled na halu s ulice, breze duž ograde" },
      { velika: "slike/hala-mareza/03.webp", mala: "slike/hala-mareza/03-m.webp", sirina: 1800, visina: 1012, opis: "Podužna fasada s industrijskim vratima i trakastim prozorima" },
      { velika: "slike/hala-mareza/04.webp", mala: "slike/hala-mareza/04-m.webp", sirina: 1800, visina: 1012, opis: "Hala uz magistralu na Marezi, pogled iz vazduha" }
    ]
  }
];

/* POČETNA
   Pri svakom otvaranju se nasumično prikaže jedna od ovih slika.
   fokus = koji dio slike ostaje vidljiv kad se siječe: 0% lijevo, 50% sredina, 100% desno */

const POCETNA = [
  { velika: "slike/pocetna/zabljak.webp", mala: "slike/pocetna/zabljak-m.webp", sirina: 1728, visina: 1136, fokus: "46%", fokusTelefon: "26%", opis: "Dvije vikendice na Žabljaku, planine u pozadini" },
  { velika: "slike/tivat/01.webp", mala: "slike/tivat/01-m.webp", sirina: 1800, visina: 1199, fokus: "50%", fokusTelefon: "50%", opis: "Porodična kuća u Tivtu, pogled preko bazena" },
  { velika: "slike/kamena-kuca/01.webp", mala: "slike/kamena-kuca/01-m.webp", sirina: 1672, visina: 941, fokus: "60%", fokusTelefon: "48%", opis: "Kamena kuća s drvenom konstrukcijom, terasom i balkonom" },
  { velika: "slike/podgorica-150/01.webp", mala: "slike/podgorica-150/01-m.webp", sirina: 1672, visina: 941, fokus: "40%", fokusTelefon: "40%", opis: "Mediteranska kuća s natkrivenom terasom i krovom od crijepa" }
];
