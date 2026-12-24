(() => {
  const STORAGE_KEY = "archeye_stats_v1";

  const STYLES = [
    {
      id: "antika",
      order: 1,
      name: "Antika",
      period: "8. stor. pr. n. l. – 5. stor.",
      cues: [
        "Trojuholníkový štít (tympanón) nad radom stĺpov",
        "Prísna symetria a zlatý rez",
        "Tri rady stĺpov: Dórsky, Iónsky (závitnice), Korintský (listy)"
      ],
      examples: "Parthenón (Atény), Panteón a Koloseum (Rím)",
      clues: [
        "Trojuholníkový tympanón podopretý radom kanelovaných stĺpov bez okien v stene chrámu.",
        "Stĺpy s dórskou, iónskou alebo korintskou hlavicou a schodiskový podstavec (krepidoma)."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.2">
        <polygon points="90,18 162,48 18,48" fill="rgba(217,119,87,0.16)"/>
        <polygon points="90,26 146,44 34,44" stroke-width="1.3"/>
        <rect x="22" y="48" width="136" height="9"/>
        <rect x="30" y="57" width="14" height="58"/><rect x="62" y="57" width="14" height="58"/>
        <rect x="104" y="57" width="14" height="58"/><rect x="136" y="57" width="14" height="58"/>
        <line x1="37" y1="59" x2="37" y2="113" stroke-width="1" opacity="0.5"/>
        <line x1="69" y1="59" x2="69" y2="113" stroke-width="1" opacity="0.5"/>
        <line x1="111" y1="59" x2="111" y2="113" stroke-width="1" opacity="0.5"/>
        <line x1="143" y1="59" x2="143" y2="113" stroke-width="1" opacity="0.5"/>
        <rect x="18" y="115" width="144" height="7"/><rect x="12" y="122" width="156" height="7"/>
      </svg>`
    },
    {
      id: "romansky",
      order: 2,
      name: "Románsky štýl",
      period: "11. – 12. stor.",
      cues: [
        "Polokruhový oblúk na oknách aj portáloch",
        "Hrubé kamenné pevnostné múry a malé okná",
        "Združené okná (bifóriá) so stĺpikom uprostred"
      ],
      examples: "Kostolík v Dražovciach, Rotunda v Skalici, Katedrála v Speyeri",
      clues: [
        "Hrubé pevnostné múry, malé polokruhové okná a združené okienka rozdelené stĺpikom.",
        "Stavba pôsobí ťažko a zavalito, oblúky sú presné polkruhy (ešte bez špičky)."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.2">
        <rect x="26" y="42" width="128" height="84" fill="rgba(229,216,197,0.06)"/>
        <polygon points="22,42 90,14 158,42"/>
        <path d="M70 126 L70 90 A20 20 0 0 1 110 90 L110 126" fill="rgba(217,119,87,0.18)"/>
        <path d="M77 126 L77 92 A13 13 0 0 1 103 92 L103 126" stroke-width="1.4"/>
        <path d="M40 76 L40 62 A8 8 0 0 1 56 62 L56 76 Z"/>
        <path d="M124 76 L124 62 A8 8 0 0 1 140 62 L140 76 Z"/>
        <path d="M74 68 L74 58 A7 7 0 0 1 88 58 L88 68 Z M92 68 L92 58 A7 7 0 0 1 106 58 L106 68 Z" stroke="#d97757"/>
        <line x1="16" y1="126" x2="164" y2="126"/>
      </svg>`
    },
    {
      id: "gotika",
      order: 3,
      name: "Gotika",
      period: "12. – 15. stor.",
      cues: [
        "Lomený (špicatý) oblúk smerujúci do neba",
        "Veľké kruhové rozetové okno s kružbou",
        "Štíhle vertikálne veže, fiály a vonkajší oporný systém"
      ],
      examples: "Dóm sv. Alžbety (Košice), Dóm sv. Martina (BA), Notre-Dame",
      clues: [
        "Lomené (špicaté) oblúky, veľká vitrážová rozeta a extrémny ťah do výšky.",
        "Vonkajšie oporné oblúky, chrliče a štíhle špicaté vežičky (fiály)."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <path d="M36 128 L36 46 L50 12 L64 46 L64 128"/>
        <path d="M116 128 L116 46 L130 12 L144 46 L144 128"/>
        <rect x="64" y="42" width="52" height="86"/>
        <polygon points="64,42 90,16 116,42"/>
        <circle cx="90" cy="64" r="14" stroke="#d97757" stroke-width="2"/>
        <circle cx="90" cy="64" r="5" stroke="#d97757" stroke-width="1.2"/>
        <line x1="90" y1="50" x2="90" y2="78" stroke="#d97757" stroke-width="1"/>
        <line x1="76" y1="64" x2="104" y2="64" stroke="#d97757" stroke-width="1"/>
        <path d="M74 128 L74 102 Q74 88 90 82 Q106 88 106 102 L106 128" fill="rgba(217,119,87,0.2)"/>
        <path d="M44 82 L44 64 Q44 56 50 52 Q56 56 56 64 L56 82 Z"/>
        <path d="M124 82 L124 64 Q124 56 130 52 Q136 56 136 64 L136 82 Z"/>
        <line x1="20" y1="128" x2="160" y2="128"/>
      </svg>`
    },
    {
      id: "renesancia",
      order: 4,
      name: "Renesancia",
      period: "15. – 16. stor.",
      cues: [
        "Pokojné horizontálne línie a rímsy medzi poschodiami",
        "Arkády s polokruhovými oblúkmi (podlubia na námestiach)",
        "Zdobená atika (lastovičie chvosty), bosáž a sgrafitá"
      ],
      examples: "Radnica v Levoči, Thurzov dom (BB), Palazzo Farnese (Rím)",
      clues: [
        "Polokruhové arkádové podlubie na prízemí a ozdobná stupňovitá atika zakrývajúca strechu.",
        "Výrazné horizontálne členenie, bosáž (kamenné kvádre) a vyškrabované sgrafitá."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <path d="M22 44 L22 28 L34 36 L46 28 L58 36 L70 28 L82 36 L94 28 L106 36 L118 28 L130 36 L142 28 L158 28 L158 44" stroke="#d97757"/>
        <rect x="22" y="44" width="136" height="82"/>
        <line x1="18" y1="44" x2="162" y2="44" stroke-width="3"/>
        <line x1="18" y1="84" x2="162" y2="84" stroke-width="2.5"/>
        <rect x="34" y="54" width="18" height="22"/><rect x="81" y="54" width="18" height="22"/><rect x="128" y="54" width="18" height="22"/>
        <path d="M32 126 L32 104 A14 14 0 0 1 60 104 L60 126" fill="rgba(217,119,87,0.16)"/>
        <path d="M76 126 L76 104 A14 14 0 0 1 104 104 L104 126" fill="rgba(217,119,87,0.16)"/>
        <path d="M120 126 L120 104 A14 14 0 0 1 148 104 L148 126" fill="rgba(217,119,87,0.16)"/>
      </svg>`
    },
    {
      id: "barok",
      order: 5,
      name: "Barok",
      period: "17. – 18. stor.",
      cues: [
        "Zvlnené fasády, krivky a zatočené štíty (volúty)",
        "Cibuľové veže, kupoly a zalomené mansardové strechy",
        "Bohatá dráma: sochy, kartuše, zlátenie a iluzívny luxus"
      ],
      examples: "Michalská brána a Mirbachov palác (BA), Belvedere (Viedeň)",
      clues: [
        "Dynamicky zvlnený volútový štít, cibuľová kupola na veži a bohatá sochárska výzdoba.",
        "Architektúra plná kriviek, elíps a divadelného pohybu — nič nie je len prísne rovné."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <path d="M90 8 C96 18 108 24 108 34 C108 42 98 46 90 46 C82 46 72 42 72 34 C72 24 84 18 90 8 Z" fill="rgba(217,119,87,0.22)" stroke="#d97757"/>
        <path d="M26 70 C40 70 48 54 64 52 C74 50 76 46 90 46 C104 46 106 50 116 52 C132 54 140 70 154 70"/>
        <rect x="28" y="70" width="124" height="56"/>
        <ellipse cx="90" cy="61" rx="10" ry="7" stroke="#d97757"/>
        <path d="M74 126 L74 96 Q90 82 106 96 L106 126"/>
        <rect x="40" y="84" width="18" height="24" rx="8"/>
        <rect x="122" y="84" width="18" height="24" rx="8"/>
        <line x1="16" y1="126" x2="164" y2="126"/>
      </svg>`
    },
    {
      id: "klasicizmus",
      order: 6,
      name: "Klasicizmus & Empír",
      period: "18. – 19. stor.",
      cues: [
        "Prísna, pokojná symetria (reakcia na „prezdobený“ barok)",
        "Vstupný portikus s antickými stĺpmi a trojuholníkovým štítom",
        "Pravidelné rady okien s rovnou rímsou, pastelová (často žltá/biela) fasáda"
      ],
      examples: "Primaciálny palác (Bratislava), Biely dom (USA), Panthéon (Paríž)",
      clues: [
        "Palác s prísnou symetriou, antickým trojuholníkovým štítom uprostred a pravidelnými obdĺžnikovými oknami.",
        "Pokojný návrat k antike bez barokového vlnenia — typická „cisárska žltá“ alebo biela fasáda."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <rect x="16" y="54" width="148" height="72"/>
        <polygon points="90,22 132,50 48,50" fill="rgba(217,119,87,0.18)" stroke="#d97757"/>
        <rect x="52" y="50" width="76" height="6"/>
        <line x1="58" y1="56" x2="58" y2="126" stroke-width="4"/>
        <line x1="79" y1="56" x2="79" y2="126" stroke-width="4"/>
        <line x1="101" y1="56" x2="101" y2="126" stroke-width="4"/>
        <line x1="122" y1="56" x2="122" y2="126" stroke-width="4"/>
        <rect x="24" y="68" width="16" height="22"/><rect x="24" y="98" width="16" height="20"/>
        <rect x="140" y="68" width="16" height="22"/><rect x="140" y="98" width="16" height="20"/>
        <line x1="10" y1="126" x2="170" y2="126"/>
      </svg>`
    },
    {
      id: "secesia",
      order: 7,
      name: "Secesia (Art Nouveau)",
      period: "1890 – 1914",
      cues: [
        "Organické vlnité čiary ako stonky rastlín (whiplash krivky)",
        "Kvetinové reliéfy, ženské tváre, pávie perá a mozaiky",
        "Asymetrické balkóny s umeleckým kovaným zábradlím"
      ],
      examples: "Modrý kostolík (Bratislava), Obecný dom (Praha), Gaudího Casa Batlló",
      clues: [
        "Vlnité „bičové“ krivky, kvetinové ornamenty, keramické mozaiky a zdobené kované balkóny.",
        "Inšpirácia prírodou a organickými tvarmi okolo roku 1900, bez ostrých pravých uhlov."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <path d="M26 126 L26 52 Q54 20 90 36 Q126 52 154 28 L154 126" fill="rgba(229,216,197,0.04)"/>
        <path d="M52 126 L52 84 C52 58 128 58 128 84 L128 126" stroke="#d97757" stroke-width="2.4"/>
        <path d="M62 84 C74 66 106 66 118 84" stroke="#d97757" stroke-width="1.4"/>
        <circle cx="90" cy="48" r="7" stroke="#d97757"/>
        <path d="M38 64 C46 50 58 58 50 72" stroke="#d97757" stroke-width="1.5"/>
        <path d="M142 54 C134 40 122 48 130 62" stroke="#d97757" stroke-width="1.5"/>
        <path d="M66 104 Q78 96 90 104 Q102 112 114 104" stroke-width="1.4"/>
        <line x1="16" y1="126" x2="164" y2="126"/>
      </svg>`
    },
    {
      id: "artdeco",
      order: 8,
      name: "Art Deco",
      period: "1920 – 1939",
      cues: [
        "Stupňovitá (zikkurat) silueta zužujúca sa do špičky",
        "Ostrá geometria: slnečné lúče (sunburst), cikcak, vejáre",
        "Zvislé drážky, lesklé kovy (mosadz, chróm) a pocit luxusu 20. rokov"
      ],
      examples: "Chrysler Building a Empire State Building (NYC), Palác Lucerna",
      clues: [
        "Stupňovitá silueta mrakodrapu, motív slnečných lúčov a ostré geometrické cikcak vzory.",
        "Luxus medzivojnových 20. a 30. rokov — prísne geometrický (na rozdiel od vlnitej secesie)."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <line x1="90" y1="10" x2="90" y2="26" stroke="#d97757" stroke-width="2.5"/>
        <rect x="74" y="26" width="32" height="18"/>
        <rect x="56" y="44" width="68" height="24"/>
        <rect x="34" y="68" width="112" height="58"/>
        <path d="M64 126 A26 26 0 0 1 116 126" stroke="#d97757"/>
        <line x1="90" y1="126" x2="90" y2="96" stroke="#d97757" stroke-width="1.4"/>
        <line x1="90" y1="126" x2="72" y2="104" stroke="#d97757" stroke-width="1.4"/>
        <line x1="90" y1="126" x2="108" y2="104" stroke="#d97757" stroke-width="1.4"/>
        <line x1="48" y1="74" x2="48" y2="120" stroke-width="1.5" opacity="0.7"/>
        <line x1="132" y1="74" x2="132" y2="120" stroke-width="1.5" opacity="0.7"/>
        <line x1="68" y1="48" x2="68" y2="66" stroke-width="1.4"/><line x1="112" y1="48" x2="112" y2="66" stroke-width="1.4"/>
        <line x1="16" y1="126" x2="164" y2="126"/>
      </svg>`
    },
    {
      id: "funkcionalizmus",
      order: 9,
      name: "Funkcionalizmus",
      period: "1920 – 1940",
      cues: [
        "Plochá strecha (často terasa) a čisté biele hladké fasády",
        "Dlhé vodorovné pásové okná, nulové ornamenty",
        "Nautické detaily: rúrkové zábradlia, okrúhle okná a stĺpy (piloti)"
      ],
      examples: "Vila Tugendhat (Brno), Kúpalisko Zelená žaba, Avion (Bratislava)",
      clues: [
        "Plochá strecha, biela fasáda úplne bez ozdôb a dlhé vodorovné pásové okná.",
        "Heslo „Forma nasleduje funkciu“ — ľahké presklené kubusy, niekedy zdvihnuté na stĺpoch."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2">
        <rect x="20" y="34" width="140" height="58" fill="rgba(229,216,197,0.06)"/>
        <rect x="28" y="48" width="124" height="18" fill="rgba(217,119,87,0.22)" stroke="#d97757"/>
        <line x1="58" y1="48" x2="58" y2="66" stroke="#d97757" stroke-width="1.3"/>
        <line x1="90" y1="48" x2="90" y2="66" stroke="#d97757" stroke-width="1.3"/>
        <line x1="122" y1="48" x2="122" y2="66" stroke="#d97757" stroke-width="1.3"/>
        <circle cx="140" cy="79" r="6" stroke-width="1.6"/>
        <line x1="34" y1="92" x2="34" y2="126" stroke-width="3.5"/>
        <line x1="74" y1="92" x2="74" y2="126" stroke-width="3.5"/>
        <line x1="114" y1="92" x2="114" y2="126" stroke-width="3.5"/>
        <line x1="148" y1="92" x2="148" y2="126" stroke-width="3.5"/>
        <line x1="20" y1="24" x2="110" y2="24" stroke-width="1.3"/>
        <line x1="20" y1="24" x2="20" y2="34" stroke-width="1.3"/><line x1="110" y1="24" x2="110" y2="34" stroke-width="1.3"/>
        <line x1="12" y1="126" x2="168" y2="126"/>
      </svg>`
    },
    {
      id: "brutalizmus",
      order: 10,
      name: "Brutalizmus",
      period: "1950 – 1975",
      cues: [
        "Surový, neomietnutý pohľadový betón (franc. béton brut)",
        "Ťažké monumentálne geometrické bloky a odvážne previsy",
        "Hlboko zapustené opakovateľné okná a viditeľná štruktúra debnenia"
      ],
      examples: "Slovenský rozhlas (BA), Most SNP, Barbican Centre (Londýn)",
      clues: [
        "Monumentálne bloky zo surového pohľadového betónu s výraznými prevismi a zapustenými oknami.",
        "Názov pochádza z francúzskeho „béton brut“ (surový betón), nie zo slova brutálny."
      ],
      svg: `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.2">
        <polygon points="18,30 162,30 144,68 36,68" fill="rgba(229,216,197,0.12)"/>
        <polygon points="36,68 144,68 128,100 52,100" fill="rgba(229,216,197,0.08)"/>
        <rect x="58" y="100" width="64" height="26" fill="rgba(229,216,197,0.15)"/>
        <g fill="#d97757" stroke="none">
          <rect x="34" y="42" width="16" height="14"/><rect x="62" y="42" width="16" height="14"/>
          <rect x="102" y="42" width="16" height="14"/><rect x="130" y="42" width="16" height="14"/>
          <rect x="52" y="78" width="16" height="12"/><rect x="82" y="78" width="16" height="12"/><rect x="112" y="78" width="16" height="12"/>
        </g>
        <line x1="12" y1="126" x2="168" y2="126"/>
      </svg>`
    }
  ];

  const COMPARISONS = [
    {
      title: "1. Románsky oblúk vs. Gotický oblúk",
      items: [
        {
          label: "Románsky (polkruh)",
          desc: "Presný polkruh, pôsobí ťažko a pevnostne. Vždy starší (11.–12. stor.).",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="3">
            <path d="M26 84 L26 48 A34 34 0 0 1 94 48 L94 84" stroke="#d97757"/>
            <line x1="16" y1="84" x2="104" y2="84"/>
          </svg>`
        },
        {
          label: "Gotický (lomený / špicatý)",
          desc: "Zbieha sa do špičky, odvádza váhu do zeme → budovy môžu byť vysoké a presvetlené.",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="3">
            <path d="M26 84 L26 52 Q26 24 60 12 Q94 24 94 52 L94 84" stroke="#d97757"/>
            <line x1="16" y1="84" x2="104" y2="84"/>
          </svg>`
        }
      ]
    },
    {
      title: "2. Tri antické hlavice stĺpov (od najjednoduchšej)",
      items: [
        {
          label: "Dórsky",
          desc: "Úplne jednoduchý vankúšik a doska, žiadne ozdoby. Pevný, mužský.",
          svg: `<svg viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.4">
            <rect x="18" y="16" width="64" height="10" stroke="#d97757"/>
            <polygon points="24,26 76,26 66,38 34,38" stroke="#d97757"/>
            <rect x="34" y="38" width="32" height="50"/>
          </svg>`
        },
        {
          label: "Iónsky",
          desc: "Dve elegantné špirálové závitnice (volúty) ako baranie rohy.",
          svg: `<svg viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.4">
            <rect x="20" y="16" width="60" height="8"/>
            <circle cx="26" cy="34" r="10" stroke="#d97757"/><circle cx="26" cy="34" r="4" stroke="#d97757"/>
            <circle cx="74" cy="34" r="10" stroke="#d97757"/><circle cx="74" cy="34" r="4" stroke="#d97757"/>
            <rect x="36" y="36" width="28" height="52"/>
          </svg>`
        },
        {
          label: "Korintský",
          desc: "Najzdobnejší — bohatý veniec vyrezávaných akantových listov.",
          svg: `<svg viewBox="0 0 100 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.2">
            <rect x="18" y="14" width="64" height="7"/>
            <path d="M24 21 C24 38 34 44 34 44 L66 44 C66 44 76 38 76 21" stroke="#d97757"/>
            <path d="M36 44 Q42 26 50 44 Q58 26 64 44" stroke="#d97757"/>
            <path d="M28 38 Q36 22 44 36 M56 36 Q64 22 72 38" stroke="#d97757"/>
            <rect x="36" y="44" width="28" height="44"/>
          </svg>`
        }
      ]
    },
    {
      title: "3. Secesia vs. Art Deco (1900 vs. 1930)",
      items: [
        {
          label: "Secesia (organická)",
          desc: "Príroda, vlnité krivky, kvety, asymetria — žiadna pravítková geometria.",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#d97757" stroke-width="2.6">
            <path d="M20 78 C24 36 52 18 66 46 C78 70 102 50 96 22"/>
            <circle cx="96" cy="22" r="6" stroke="#e5d8c5"/>
            <path d="M36 52 C48 48 52 64 40 72" stroke="#e5d8c5" stroke-width="1.8"/>
          </svg>`
        },
        {
          label: "Art Deco (geometrické)",
          desc: "Pravítko a kružidlo: lúče slnka, cikcak, stupňovité rohy, symetria.",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#d97757" stroke-width="2.4">
            <polyline points="18,76 34,54 50,76 66,54 82,76 98,54" stroke="#e5d8c5"/>
            <path d="M26 52 A34 34 0 0 1 94 52"/>
            <line x1="60" y1="52" x2="60" y2="14"/><line x1="60" y1="52" x2="34" y2="24"/><line x1="60" y1="52" x2="86" y2="24"/>
          </svg>`
        }
      ]
    },
    {
      title: "4. Funkcionalizmus vs. Brutalizmus",
      items: [
        {
          label: "Funkcionalizmus (1930s)",
          desc: "Ľahký, biely, presklené pásové okná, štíhle stĺpy — pôsobí vzdušne.",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.2">
            <rect x="16" y="22" width="88" height="38"/>
            <rect x="22" y="32" width="76" height="14" fill="rgba(217,119,87,0.25)" stroke="#d97757"/>
            <line x1="26" y1="60" x2="26" y2="84"/><line x1="94" y1="60" x2="94" y2="84"/>
          </svg>`
        },
        {
          label: "Brutalizmus (1960s)",
          desc: "Ťažký surový betón, masívne previsy a hlboké tiene — pôsobí ako pevnosť.",
          svg: `<svg viewBox="0 0 120 96" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#e5d8c5" stroke-width="2.4">
            <polygon points="14,18 106,18 92,52 28,52" fill="rgba(229,216,197,0.16)"/>
            <rect x="36" y="52" width="48" height="32" fill="rgba(229,216,197,0.1)"/>
            <rect x="28" y="28" width="16" height="12" fill="#d97757" stroke="none"/>
            <rect x="52" y="28" width="16" height="12" fill="#d97757" stroke="none"/>
            <rect x="76" y="28" width="16" height="12" fill="#d97757" stroke="none"/>
          </svg>`
        }
      ]
    }
  ];

  function loadData() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && typeof raw.total === "number") return raw;
    } catch {}
    return { total: 0, correct: 0, streak: 0, mastered: {} };
  }

  const state = {
    data: loadData(),
    quizMode: "mix",
    currentQ: null
  };

  const shuffle = (arr) => {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };
  const randItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    renderStats();
  }

  function renderStats() {
    const m = Object.values(state.data.mastered).filter(Boolean).length;
    const acc = state.data.total > 0 ? Math.round((state.data.correct / state.data.total) * 100) : 0;
    document.getElementById("stat-streak").textContent = state.data.streak;
    document.getElementById("stat-mastered").textContent = m;
    document.getElementById("stat-acc").textContent = acc + "%";
  }

  // ===== TABS =====
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((t) => {
        t.classList.toggle("active", t === btn);
        t.setAttribute("aria-selected", t === btn ? "true" : "false");
      });
      document.querySelectorAll(".panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${btn.dataset.tab}`);
      });
      if (btn.dataset.tab === "timeline") renderTimeline();
    });
  });

  // ===== TAB 1: TIMELINE =====
  function renderTimeline() {
    const list = document.getElementById("timeline-list");
    list.innerHTML = "";
    STYLES.forEach((s) => {
      const isM = !!state.data.mastered[s.id];
      const card = document.createElement("article");
      card.className = "style-card" + (isM ? " mastered" : "");
      card.innerHTML = `
        <div class="blueprint-box">${s.svg}</div>
        <div class="style-body">
          <div class="style-head">
            <span class="style-name">${s.order}. ${s.name}</span>
            <span class="period-pill">${s.period}</span>
          </div>
          <ul class="cues-list">${s.cues.map((c) => `<li>${c}</li>`).join("")}</ul>
          <div class="examples"><strong>Príklady:</strong> ${s.examples}</div>
          <div class="style-foot">
            <button class="master-btn ${isM ? "on" : ""}">${isM ? "✓ Ovládam" : "Označiť ako naučené"}</button>
          </div>
        </div>
      `;
      card.querySelector(".master-btn").addEventListener("click", () => {
        state.data.mastered[s.id] = !state.data.mastered[s.id];
        saveData();
        renderTimeline();
      });
      list.appendChild(card);
    });
  }

  // ===== TAB 2: COMPARISONS =====
  function renderComparisons() {
    const list = document.getElementById("compare-list");
    list.innerHTML = COMPARISONS.map((cmp) => `
      <article class="compare-card">
        <div class="compare-title">${cmp.title}</div>
        <div class="compare-grid">
          ${cmp.items.map((it) => `
            <div class="cmp-col">
              <div class="blueprint-box">${it.svg}</div>
              <div class="cmp-label">${it.label}</div>
              <div class="cmp-desc">${it.desc}</div>
            </div>
          `).join("")}
        </div>
      </article>
    `).join("");
  }

  // ===== TAB 3: QUIZ =====
  const qBadge = document.getElementById("q-badge");
  const qStage = document.getElementById("q-stage");
  const qPrompt = document.getElementById("q-prompt");
  const qOpts = document.getElementById("q-options");
  const qFb = document.getElementById("q-feedback");
  const qNext = document.getElementById("q-next");

  document.getElementById("quiz-modes").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.quizMode = btn.dataset.mode;
    document.querySelectorAll("#quiz-modes .chip").forEach((c) => c.classList.toggle("active", c === btn));
    nextQuestion();
  });

  function nextQuestion() {
    const mode = state.quizMode === "mix" ? randItem(["facade", "clue", "chrono"]) : state.quizMode;
    qFb.innerHTML = "";
    qNext.classList.add("hidden");
    qOpts.innerHTML = "";

    if (mode === "chrono") {
      const pair = shuffle(STYLES).slice(0, 2);
      const older = pair[0].order < pair[1].order ? pair[0] : pair[1];
      const newer = pair[0].order < pair[1].order ? pair[1] : pair[0];
      state.currentQ = {
        mode,
        correctId: older.id,
        correctLabel: older.name,
        explain: `${older.name} (${older.period}) je starší ako ${newer.name} (${newer.period}).`,
        answered: false
      };
      qBadge.textContent = "Chronológia";
      qStage.innerHTML = `<div class="chrono-vs"><span class="chrono-pill">${pair[0].name}</span><span>vs.</span><span class="chrono-pill">${pair[1].name}</span></div>`;
      qPrompt.textContent = "Ktorý z týchto dvoch štýlov vznikol SKÔR?";
      pair.forEach((s) => {
        const b = document.createElement("button");
        b.className = "opt-btn";
        b.textContent = s.name;
        b.addEventListener("click", () => answerQ(s.id, b));
        qOpts.appendChild(b);
      });
      return;
    }

    const target = randItem(STYLES);
    const distractors = shuffle(STYLES.filter((s) => s.id !== target.id)).slice(0, 3);
    const options = shuffle([target, ...distractors]);

    state.currentQ = {
      mode,
      target,
      correctId: target.id,
      correctLabel: target.name,
      explain: `${target.name} (${target.period}): ${target.cues[0]}.`,
      answered: false
    };

    if (mode === "facade") {
      qBadge.textContent = "Spoznaj fasádu";
      qStage.innerHTML = target.svg;
      qPrompt.textContent = "Aký architektonický štýl vidíš na nákrese?";
    } else {
      qBadge.textContent = "Podľa detailu";
      qStage.innerHTML = `<div class="stage-clue-text">„${randItem(target.clues)}“</div>`;
      qPrompt.textContent = "Ktorý štýl zodpovedá tomuto opisu?";
    }

    options.forEach((s) => {
      const b = document.createElement("button");
      b.className = "opt-btn";
      b.textContent = s.name;
      b.addEventListener("click", () => answerQ(s.id, b));
      qOpts.appendChild(b);
    });
  }

  function answerQ(chosenId, btn) {
    if (state.currentQ.answered) return;
    state.currentQ.answered = true;
    const ok = chosenId === state.currentQ.correctId;

    state.data.total += 1;
    if (ok) {
      state.data.correct += 1;
      state.data.streak += 1;
      if (state.currentQ.target) state.data.mastered[state.currentQ.target.id] = true;
    } else {
      state.data.streak = 0;
    }
    saveData();

    Array.from(qOpts.children).forEach((el) => {
      el.disabled = true;
      if (el.textContent === state.currentQ.correctLabel) el.classList.add("correct");
      else if (el === btn) el.classList.add("wrong");
    });

    qFb.innerHTML = `
      <div class="fb-box ${ok ? "good" : "bad"}">
        <strong>${ok ? "✓ Výborne!" : `✗ Správna odpoveď: ${state.currentQ.correctLabel}`}</strong>
        <span>${state.currentQ.explain}</span>
      </div>
    `;
    qNext.classList.remove("hidden");
  }

  qNext.addEventListener("click", nextQuestion);

  document.getElementById("reset-stats").addEventListener("click", () => {
    if (confirm("Vynulovať pokrok v ArchEye?")) {
      state.data = { total: 0, correct: 0, streak: 0, mastered: {} };
      saveData();
      renderTimeline();
    }
  });

  // Init
  renderStats();
  renderTimeline();
  renderComparisons();
  nextQuestion();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
