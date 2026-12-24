(() => {
  const STORAGE_KEY = "geometa_lab_v1";

  // SVG Builders for crisp offline GeoGuessr visuals
  const bollardSvg = (inner) =>
    `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="128" rx="34" ry="6" fill="#17303c"/>
      ${inner}
    </svg>`;

  const plateSvg = (bg, border, textColor, code, leftStrip = "", rightStrip = "", topStrip = "", text = "AB 123 CD") =>
    `<svg viewBox="0 0 240 80" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="12" width="228" height="56" rx="7" fill="${bg}" stroke="${border}" stroke-width="3"/>
      ${topStrip ? `<rect x="8" y="14" width="224" height="14" rx="4" fill="${topStrip}"/>` : ""}
      ${leftStrip ? `<rect x="8" y="14" width="26" height="52" rx="4" fill="${leftStrip}"/>` : ""}
      ${rightStrip ? `<rect x="206" y="14" width="26" height="52" rx="4" fill="${rightStrip}"/>` : ""}
      ${code ? `<text x="21" y="59" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#fff">${code}</text>` : ""}
      <text x="${leftStrip && !rightStrip ? 132 : 120}" y="${topStrip ? 56 : 49}" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="25" font-weight="900" letter-spacing="1.5" fill="${textColor}">${text}</text>
    </svg>`;

  const chevronSvg = (bg, arrow) =>
    `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="16" width="160" height="68" rx="6" fill="${bg}" stroke="#334155" stroke-width="3"/>
      <polygon points="28,16 56,16 80,50 56,84 28,84 52,50" fill="${arrow}"/>
      <polygon points="74,16 102,16 126,50 102,84 74,84 98,50" fill="${arrow}"/>
      <polygon points="120,16 148,16 170,50 148,84 120,84 144,50" fill="${arrow}"/>
    </svg>`;

  const scriptSvg = (big, sub, accent = "#10b981") =>
    `<svg viewBox="0 0 220 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="204" height="94" rx="12" fill="#10232c" stroke="${accent}" stroke-width="2"/>
      <text x="110" y="56" text-anchor="middle" font-family="system-ui,sans-serif" font-size="30" font-weight="900" fill="#f8fafc">${big}</text>
      <text x="110" y="84" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" fill="#94b8c7">${sub}</text>
    </svg>`;

  const CATEGORIES = [
    { id: "all", label: "Všetky" },
    { id: "bollard", label: "Stĺpiky" },
    { id: "plate", label: "ŠPZ" },
    { id: "road", label: "Značky & Cesty" },
    { id: "pole", label: "Stĺpy & Jazyk" }
  ];

  const METAS = [
    // ===== BOLLARDS =====
    {
      id: "b_czsk", cat: "bollard", country: "Česko / Slovensko",
      title: "Dve oranžové odrazky v čiernom páse",
      desc: "Biely stĺpik so šikmým čiernym pruhom a dvoma oranžovými (alebo červeným) reflexnými pásmi nad sebou.",
      hook: "Pamätaj: Dve krajiny (CZ+SK) = 2 oranžové odrazky nad sebou!",
      svg: bollardSvg(`
        <path d="M44 126 L44 24 Q60 12 76 24 L76 126 Z" fill="#f8fafc"/>
        <polygon points="44,32 76,42 76,72 44,62" fill="#111827"/>
        <rect x="52" y="42" width="16" height="6" rx="1" fill="#f97316"/>
        <rect x="52" y="52" width="16" height="6" rx="1" fill="#f97316"/>
      `)
    },
    {
      id: "b_de", cat: "bollard", country: "Nemecko",
      title: "Čierny šikmý vrch + zvislý biely pás",
      desc: "Biely stĺpik s čiernym šikmým pruhom hore a bielym zvislým obdĺžnikom vpredu (vzadu sú 2 biele bodky).",
      hook: "Nemecko = čistá čierno-biela bez červenej!",
      svg: bollardSvg(`
        <path d="M45 126 L45 20 L75 30 L75 126 Z" fill="#f8fafc"/>
        <polygon points="45,20 75,30 75,64 45,54" fill="#111827"/>
        <rect x="56" y="30" width="8" height="24" rx="1" fill="#ffffff"/>
      `)
    },
    {
      id: "b_at", cat: "bollard", country: "Rakúsko",
      title: "Čierny vrch + červený zvislý pásik",
      desc: "Takmer rovnaký ako nemecký, ale namiesto bielej odrazky má výrazný červený (vpravo) alebo biely (vľavo) zvislý pásik.",
      hook: "Rakúsko má v vlajke červenú → červený zvislý pásik na čiernom vrchu.",
      svg: bollardSvg(`
        <path d="M45 126 L45 20 L75 28 L75 126 Z" fill="#f8fafc"/>
        <polygon points="45,20 75,28 75,62 45,54" fill="#111827"/>
        <rect x="56" y="28" width="8" height="24" rx="1" fill="#ef4444"/>
      `)
    },
    {
      id: "b_pl", cat: "bollard", country: "Poľsko",
      title: "Červený šikmý pruh na bielom stĺpiku",
      desc: "Biely stĺpik bez čiernej — len jasný šikmý červený pruh s malým bielym/červeným obdĺžnikom.",
      hook: "Poľská vlajka = biela + červená, žiadna čierna!",
      svg: bollardSvg(`
        <path d="M44 126 L44 22 Q60 14 76 22 L76 126 Z" fill="#f8fafc"/>
        <polygon points="44,36 76,46 76,66 44,56" fill="#dc2626"/>
        <rect x="54" y="45" width="12" height="9" rx="1" fill="#ffffff"/>
      `)
    },
    {
      id: "b_fr", cat: "bollard", country: "Francúzsko",
      title: "Biely okrúhly valec s červeným pásom",
      desc: "Okrúhly biely stĺpik (často plastový) s tenkým červeným pásom po celom obvode v hornej časti.",
      hook: "Francúzsko = elegantný biely valec ako cigareta s červeným prúžkom.",
      svg: bollardSvg(`
        <rect x="46" y="24" width="28" height="102" rx="10" fill="#f8fafc"/>
        <rect x="46" y="42" width="28" height="16" fill="#dc2626"/>
        <rect x="46" y="47" width="28" height="6" fill="#fca5a5" opacity="0.55"/>
      `)
    },
    {
      id: "b_is", cat: "bollard", country: "Island",
      title: "Celožltý stĺpik s bielym pásikom",
      desc: "Jediný celožltý cestný stĺpik v Európe s tenkou bielou reflexnou páskou blízko vrchu.",
      hook: "Žltý stĺpik uprostred ničoho = 100 % Island!",
      svg: bollardSvg(`
        <rect x="50" y="22" width="20" height="104" rx="4" fill="#facc15"/>
        <rect x="50" y="34" width="20" height="12" fill="#ffffff"/>
      `)
    },
    {
      id: "b_es", cat: "bollard", country: "Španielsko",
      title: "Žltá odrazka v čiernom šikmom páse",
      desc: "Plochý biely stĺpik s čiernym šikmým pásom a výraznou žltou obdĺžnikovou odrazkou v strede.",
      hook: "Španielsko = slnečná žltá odrazka v čiernom páse.",
      svg: bollardSvg(`
        <path d="M44 126 L44 22 L76 28 L76 126 Z" fill="#f8fafc"/>
        <polygon points="44,34 76,40 76,66 44,60" fill="#111827"/>
        <rect x="53" y="44" width="14" height="10" rx="1" fill="#facc15"/>
      `)
    },
    {
      id: "b_it", cat: "bollard", country: "Taliansko",
      title: "Vysoký čierny vrch s bielym/červeným pásom",
      desc: "Stĺpik, ktorý má hornú polovicu celú čiernu so šikmo skosenou strieškou a červenou/bielou zvislou odrazkou.",
      hook: "Taliansko = nosí „čierny oblek“ až do polovice stĺpika.",
      svg: bollardSvg(`
        <path d="M44 126 L44 24 L76 16 L76 126 Z" fill="#f8fafc"/>
        <path d="M44 74 L44 24 L76 16 L76 74 Z" fill="#0f172a"/>
        <rect x="55" y="32" width="10" height="28" rx="1" fill="#ef4444"/>
      `)
    },
    {
      id: "b_fi", cat: "bollard", country: "Fínsko",
      title: "Dva tenké čierne pruhy s bielou odrazkou",
      desc: "Biely stĺpik s dvoma úzkymi vodorovnými čiernymi pruhmi, medzi ktorými je biely reflexný pás.",
      hook: "Fínsko = čisto vodorovný „sendvič“ čierna–biela–čierna.",
      svg: bollardSvg(`
        <rect x="48" y="24" width="24" height="102" rx="4" fill="#f8fafc"/>
        <rect x="48" y="36" width="24" height="8" fill="#111827"/>
        <rect x="48" y="44" width="24" height="12" fill="#e2e8f0"/>
        <rect x="48" y="56" width="24" height="8" fill="#111827"/>
      `)
    },
    {
      id: "b_nz", cat: "bollard", country: "Nový Zéland",
      title: "Veľký červený pás hore na tenkom bielom stĺpiku",
      desc: "Tenký biely stĺpik, ktorý má hore široký červený pás obopínajúci vrch s úzkym bielym pásikom.",
      hook: "Nový Zéland = červená „čiapka“ na bielom stĺpiku (a jazdí sa vľavo).",
      svg: bollardSvg(`
        <rect x="51" y="20" width="18" height="106" rx="3" fill="#f8fafc"/>
        <rect x="51" y="26" width="18" height="30" fill="#dc2626"/>
        <rect x="51" y="38" width="18" height="6" fill="#ffffff"/>
      `)
    },

    // ===== PLATES =====
    {
      id: "p_it", cat: "plate", country: "Taliansko",
      title: "Dva modré pruhy (vľavo aj vpravo)",
      desc: "Jedna z mála krajín (okrem Albánska), ktorá má modrý pruh na oboch stranách ŠPZ. Predná značka je často nezvyčajne malá.",
      hook: "2 modré okraje = takmer vždy Taliansko!",
      svg: plateSvg("#ffffff", "#cbd5e1", "#0f172a", "I", "#1d4ed8", "#1d4ed8", "", "AB 123 CD")
    },
    {
      id: "p_nl", cat: "plate", country: "Holandsko",
      title: "Celožltá ŠPZ s modrým EÚ pruhom",
      desc: "Vpredu aj vzadu sýto žltá ŠPZ s čiernym písmom (podobnú má len Luxembursko, ktoré je kopcovité, zatiaľ čo Holandsko je rovina).",
      hook: "Žltá ŠPZ + rovina + cyklotrasy = Holandsko.",
      svg: plateSvg("#facc15", "#ca8a04", "#111827", "NL", "#1d4ed8", "", "", "G-123-AB")
    },
    {
      id: "p_be", cat: "plate", country: "Belgicko",
      title: "Červené písmo na bielej značke",
      desc: "Unikátna v celej Európe: biela ŠPZ s tmavočervenými znakmi a červeným lemovaním (aj rozmazaná vyzerá ružovo-červeno).",
      hook: "Červené písmo na ŠPZ = okamžite Belgicko!",
      svg: plateSvg("#ffffff", "#b91c1c", "#b91c1c", "B", "#1d4ed8", "", "", "1-ABC-234")
    },
    {
      id: "p_ch", cat: "plate", country: "Švajčiarsko",
      title: "Malá biela značka bez modrého EÚ pruhu",
      desc: "Kompaktná čisto biela ŠPZ (bez modrého pruhu, lebo nie sú v EÚ) s malým červeným krížom a erbom kantónu.",
      hook: "Žiadny modrý pruh + miniatúrna predná ŠPZ = Švajčiarsko.",
      svg: `<svg viewBox="0 0 240 80" xmlns="http://www.w3.org/2000/svg">
        <rect x="30" y="16" width="180" height="48" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="40" y="28" width="18" height="22" rx="2" fill="#dc2626"/>
        <rect x="47" y="32" width="4" height="14" fill="#fff"/>
        <rect x="42" y="37" width="14" height="4" fill="#fff"/>
        <text x="132" y="48" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="22" font-weight="900" fill="#0f172a">ZH 48219</text>
      </svg>`
    },
    {
      id: "p_uk", cat: "plate", country: "Veľká Británia",
      title: "Biela vpredu, žltá vzadu (bez EÚ pruhu)",
      desc: "Autá v UK majú vpredu bielu a vzadu žltú ŠPZ. Po Brexite väčšinou nemajú modrý EÚ pruh.",
      hook: "Biela vpredu + žltá vzadu + jazda vľavo = UK.",
      svg: `<svg viewBox="0 0 240 90" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="6" width="208" height="34" rx="5" fill="#fff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="120" y="30" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="900" fill="#111827">AB12 CDE</text>
        <rect x="16" y="48" width="208" height="34" rx="5" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <text x="120" y="72" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="900" fill="#111827">AB12 CDE</text>
      </svg>`
    },
    {
      id: "p_no", cat: "plate", country: "Nórsko",
      title: "Zelené ŠPZ na dodávkach",
      desc: "Nórsko dáva 2-miestnym úžitkovým autám a dodávkam výrazné zelené ŠPZ (s modrým pruhom N vľavo).",
      hook: "Zelená ŠPZ na dodávke na severe = Nórsko!",
      svg: plateSvg("#22c55e", "#15803d", "#052e16", "N", "#1d4ed8", "", "", "EL 45821")
    },
    {
      id: "p_jp", cat: "plate", country: "Japonsko",
      title: "Široká obdĺžniková biela (zelené písmo) / žltá",
      desc: "Japonské značky sú kratšie a vyššie (pomer 2:1) — bežné autá majú biele pozadie so zeleným písmom, malé Kei autá celožlté.",
      hook: "Krátka 2:1 značka, často žltá na mikroautách = Japonsko.",
      svg: `<svg viewBox="0 0 240 86" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="12" width="96" height="62" rx="6" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>
        <text x="64" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#15803d">品川 300</text>
        <text x="64" y="60" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="900" fill="#15803d">12-34</text>
        <rect x="128" y="12" width="96" height="62" rx="6" fill="#facc15" stroke="#ca8a04" stroke-width="2.5"/>
        <text x="176" y="34" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="800" fill="#111827">横浜 580</text>
        <text x="176" y="60" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="900" fill="#111827">56-78</text>
      </svg>`
    },
    {
      id: "p_br", cat: "plate", country: "Brazília / Mercosur",
      title: "Modrý pás HORE cez celú značku",
      desc: "Nové značky krajín Mercosur (hlavne Brazília, Argentína, Uruguaj) majú modrý pruh pozdĺž horného okraja.",
      hook: "Modrý pruh vľavo = EÚ. Modrý pruh HORE = Južná Amerika (hlavne Brazília)!",
      svg: plateSvg("#ffffff", "#94a3b8", "#0f172a", "", "", "", "#1d4ed8", "BRA2E19")
    },

    // ===== ROADS & SIGNS =====
    {
      id: "r_se", cat: "road", country: "Švédsko",
      title: "Žlté výstražné značky s červeným okrajom",
      desc: "Švédsko (a Fínsko/Poľsko) používa žlté pozadie výstražných trojuholníkov. Švédsko k tomu pridáva krátke prerušované biele krajnice!",
      hook: "Žltý trojuholník + prerušovaná krajnica = Švédsko.",
      svg: `<svg viewBox="0 0 140 120" xmlns="http://www.w3.org/2000/svg">
        <polygon points="70,12 126,108 14,108" fill="#facc15" stroke="#dc2626" stroke-width="10" stroke-linejoin="round"/>
        <text x="70" y="92" text-anchor="middle" font-family="sans-serif" font-size="48" font-weight="900" fill="#111827">!</text>
      </svg>`
    },
    {
      id: "r_ie", cat: "road", country: "Írsko",
      title: "Žltý kosoštvorec (jediný v Európe!)",
      desc: "Írsko ako jediná krajina v Európe používa pre výstražné značky americký tvar žltého kosoštvorca — a jazdí vľavo.",
      hook: "Žltý kosoštvorec + európska krajina + vľavo = 100 % Írsko!",
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="24" width="72" height="72" rx="6" transform="rotate(45 60 60)" fill="#facc15" stroke="#111827" stroke-width="5"/>
        <path d="M60 80 L60 46 M60 46 L48 58 M60 46 L72 58" stroke="#111827" stroke-width="6" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    {
      id: "r_es_ped", cat: "road", country: "Španielsko",
      title: "Prechod pre chodcov s 8 pruhmi",
      desc: "Zatiaľ čo väčšina Európy má na modrej značke prechodu 3–5 pruhov, Španielsko má hustých 8 pruhov (a Andorra 7).",
      hook: "Hustá „klávesnica“ z 8 pruhov na modrej značke = Španielsko!",
      svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="14" width="92" height="92" rx="8" fill="#1d4ed8" stroke="#fff" stroke-width="4"/>
        <polygon points="60,24 96,94 24,94" fill="#fff"/>
        <circle cx="60" cy="48" r="6" fill="#111827"/>
        <path d="M60 55 L56 72 M60 55 L68 68 M60 60 L50 64" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
        <g fill="#111827">
          <rect x="30" y="84" width="5" height="6"/><rect x="38" y="84" width="5" height="6"/>
          <rect x="46" y="84" width="5" height="6"/><rect x="54" y="84" width="5" height="6"/>
          <rect x="62" y="84" width="5" height="6"/><rect x="70" y="84" width="5" height="6"/>
          <rect x="78" y="84" width="5" height="6"/><rect x="86" y="84" width="5" height="6"/>
        </g>
      </svg>`
    },
    {
      id: "r_chev_yb", cat: "road", country: "Poľsko / Škandinávia / NZ",
      title: "Žlto-čierne šípky v zákrute (Chevrons)",
      desc: "Výrazné čierne šípky na žltom pozadí (alebo naopak) sú typické pre Švédsko, Nórsko, Poľsko a Nový Zéland.",
      hook: "Čierno-žlté zákruty = Sever Európy, Poľsko alebo NZ.",
      svg: chevronSvg("#facc15", "#111827")
    },
    {
      id: "r_chev_rw", cat: "road", country: "Rakúsko / Taliansko / Švajčiarsko",
      title: "Červeno-biele šípky v zákrute",
      desc: "Červeno-biele šípky v zákrutách nájdeš najčastejšie v alpských krajinách (Rakúsko, Švajčiarsko), v Taliansku a Belgicku.",
      hook: "Červeno-biele šípky = Alpy & Taliansko.",
      svg: chevronSvg("#ffffff", "#dc2626")
    },
    {
      id: "r_chev_bw", cat: "road", country: "Francúzsko / Španielsko",
      title: "Modro-biele šípky v zákrute",
      desc: "Biele šípky na modrom podklade sú typickým poznávacím znakom francúzskych a španielskych ciest.",
      hook: "Modro-biela zákruta = Francúzsko alebo Španielsko.",
      svg: chevronSvg("#1d4ed8", "#ffffff")
    },
    {
      id: "r_us_lines", cat: "road", country: "USA / Kanada",
      title: "Dvojitá žltá stredová čiara + biele kraje",
      desc: "Severná Amerika (a časť Latinskej Ameriky) oddeľuje protismery žltou čiarou, zatiaľ čo Európa používa takmer vždy bielu.",
      hook: "Žltý stred + biele kraje = Amerika!",
      svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="6" width="160" height="98" rx="10" fill="#1e293b"/>
        <line x1="26" y1="10" x2="26" y2="100" stroke="#f8fafc" stroke-width="5"/>
        <line x1="154" y1="10" x2="154" y2="100" stroke="#f8fafc" stroke-width="5"/>
        <line x1="85" y1="10" x2="85" y2="100" stroke="#facc15" stroke-width="4.5"/>
        <line x1="95" y1="10" x2="95" y2="100" stroke="#facc15" stroke-width="4.5"/>
      </svg>`
    },
    {
      id: "r_se_dash", cat: "road", country: "Švédsko / Dánsko",
      title: "Krátke prerušované biele krajnice",
      desc: "Na rozdiel od plných čiar na krajoch vozovky v strednej Európe majú Švédsko, Dánsko a Estónsko typické prerušované krajnice.",
      hook: "Prerušovaná čiara na OKRAJI cesty = Švédsko alebo Dánsko.",
      svg: `<svg viewBox="0 0 180 110" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="6" width="160" height="98" rx="10" fill="#1e293b"/>
        <line x1="26" y1="12" x2="26" y2="98" stroke="#f8fafc" stroke-width="5" stroke-dasharray="12 10"/>
        <line x1="154" y1="12" x2="154" y2="98" stroke="#f8fafc" stroke-width="5" stroke-dasharray="12 10"/>
        <line x1="90" y1="12" x2="90" y2="98" stroke="#f8fafc" stroke-width="4" stroke-dasharray="22 18"/>
      </svg>`
    },

    // ===== POLES & SCRIPTS =====
    {
      id: "l_ro", cat: "pole", country: "Rumunsko",
      title: "Dierovaný betónový stĺp + bielo natretý spodok",
      desc: "Rumunsko (a Moldavsko) má betónové stĺpy s otvormi a veľmi často bielo natretý spodok stĺpov aj kmeňov stromov popri ceste.",
      hook: "Biely náter na spodku stĺpa + znaky ș/ț = Rumunsko!",
      svg: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
        <polygon points="52,10 68,10 74,132 46,132" fill="#94a3b8"/>
        <polygon points="48,94 72,94 74,132 46,132" fill="#f8fafc"/>
        <rect x="57" y="22" width="6" height="12" rx="1" fill="#0b151a"/>
        <rect x="57" y="42" width="6" height="12" rx="1" fill="#0b151a"/>
        <rect x="57" y="62" width="6" height="12" rx="1" fill="#0b151a"/>
        <rect x="57" y="82" width="6" height="10" rx="1" fill="#0b151a"/>
      </svg>`
    },
    {
      id: "l_fr_pole", cat: "pole", country: "Francúzsko",
      title: "Betónový stĺp s modrým štítkom",
      desc: "Typický francúzsky stĺp má štvorcový prierez, malé diery v hornej časti a výrazný modrý obdĺžnikový štítok (často s bielym textom).",
      hook: "Modrá nálepka v strede stĺpa = Francúzsko!",
      svg: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
        <polygon points="53,10 67,10 71,132 49,132" fill="#cbd5e1"/>
        <circle cx="60" cy="24" r="3" fill="#0b151a"/>
        <circle cx="60" cy="36" r="3" fill="#0b151a"/>
        <circle cx="60" cy="48" r="3" fill="#0b151a"/>
        <rect x="51" y="68" width="18" height="22" rx="2" fill="#2563eb"/>
        <line x1="54" y1="76" x2="66" y2="76" stroke="#fff" stroke-width="2"/>
        <line x1="54" y1="82" x2="64" y2="82" stroke="#fff" stroke-width="2"/>
      </svg>`
    },
    {
      id: "l_jp_pole", cat: "pole", country: "Japonsko",
      title: "Žlto-čierne reflexné pruhy na stĺpoch",
      desc: "Japonské stĺpy elektrického vedenia majú takmer všade žlto-čierne šikmé alebo zvislé výstražné návleky nízko nad zemou.",
      hook: "Žlto-čierny „osa“ pruh na stĺpe = Japonsko (alebo Taiwan)!",
      svg: `<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg">
        <rect x="50" y="10" width="20" height="122" fill="#94a3b8"/>
        <rect x="49" y="68" width="22" height="44" fill="#facc15"/>
        <polygon points="49,72 71,82 71,90 49,80" fill="#111827"/>
        <polygon points="49,88 71,98 71,106 49,96" fill="#111827"/>
      </svg>`
    },
    {
      id: "l_hu", cat: "pole", country: "Maďarsko",
      title: "Dvojité dĺžne ő / ű + „utca“",
      desc: "Maďarčina je jediný jazyk na svete, ktorý používa dvojitý šikmý dĺžeň nad o a u (ő, ű). Ulica sa píše „utca“.",
      hook: "Znaky ő alebo ű = 100 % Maďarsko!",
      svg: scriptSvg("ő  ű  utca", "Győr · Szőlő utca", "#10b981")
    },
    {
      id: "l_pl", cat: "pole", country: "Poľsko",
      title: "Prečiarknuté ł + zhluky cz / sz / rz",
      desc: "Poľština má okamžite rozpoznateľné prečiarknuté „ł“ a typické dvojice cz, sz, rz, ść. Ulica sa píše „ul.“.",
      hook: "Prečiarknuté ł = okamžite Poľsko!",
      svg: scriptSvg("ł  ść  cz", "Łódź · ul. Kwiatowa", "#ef4444")
    },
    {
      id: "l_nodk", cat: "pole", country: "Nórsko / Dánsko",
      title: "Prečiarknuté ø a písmená æ / å",
      desc: "Zatiaľ čo Švédsko píše ö a ä (dve bodky), Nórsko a Dánsko používajú prečiarknuté ø a spojené æ.",
      hook: "Bodky ä/ö = Švédsko. Prečiarknuté ø/æ = Nórsko alebo Dánsko!",
      svg: scriptSvg("ø  æ  å", "København · Tromsø", "#38bdf8")
    },
    {
      id: "l_fi", cat: "pole", country: "Fínsko",
      title: "Zdvojené písmená ää / kk / tt + „tie / katu“",
      desc: "Fínčina je plná zdvojených samohlások aj spoluhlások (aa, ää, kk, pp) a ulice končia takmer vždy na -tie alebo -katu.",
      hook: "Dvojité ää/kk + slová končiace na -katu/-tie = Fínsko!",
      svg: scriptSvg("ää  kk  -katu", "Jyväskylä · Rantatie", "#60a5fa")
    },
    {
      id: "l_nl", cat: "pole", country: "Holandsko",
      title: "Spojenie „ij“ + slová straat / plein",
      desc: "Holandčina veľmi často používa spojenie písmen „ij“ (Nijmegen, Dijk) a názvy ulíc končia na -straat, -weg alebo -plein.",
      hook: "Kombinácia „ij“ + „straat“ = Holandsko (alebo Flámsko).",
      svg: scriptSvg("ij  -straat", "Nijmegen · Kerkstraat", "#f59e0b")
    }
  ];

  // 12 Detective Combos (3 clues from one country)
  const DETECTIVE_CASES = [
    {
      country: "Holandsko",
      clues: [
        { type: "svg", label: "ŠPZ", ref: "p_nl" },
        { type: "svg", label: "Nápis", ref: "l_nl" },
        { type: "text", label: "Prostredie", text: "Červený asfalt cyklotrasy, úplná rovina" }
      ],
      explain: "Celožltá EÚ ŠPZ + spojenie „ij / straat“ + červené cyklotrasy sú neklamným podpisom Holandska."
    },
    {
      country: "Taliansko",
      clues: [
        { type: "svg", label: "ŠPZ", ref: "p_it" },
        { type: "svg", label: "Stĺpik", ref: "b_it" },
        { type: "svg", label: "Zákruta", ref: "r_chev_rw" }
      ],
      explain: "Dva modré pruhy na ŠPZ, stĺpik s čiernou hornou polovicou a červeno-biele šípky = Taliansko."
    },
    {
      country: "Švédsko",
      clues: [
        { type: "svg", label: "Značka", ref: "r_se" },
        { type: "svg", label: "Cesta", ref: "r_se_dash" },
        { type: "text", label: "Nápis", text: "Göteborg · Storgatan (ä, ö, å)" }
      ],
      explain: "Žlté výstražné trojuholníky, prerušované biele krajnice a písmená ä/ö/å = Švédsko."
    },
    {
      country: "Japonsko",
      clues: [
        { type: "svg", label: "ŠPZ", ref: "p_jp" },
        { type: "svg", label: "Stĺp", ref: "l_jp_pole" },
        { type: "text", label: "Premávka", text: "Jazdí sa vľavo, nízke Kei autá" }
      ],
      explain: "Krátke biele/žlté ŠPZ, žlto-čierne pruhy na stĺpoch a jazda vľavo = Japonsko."
    },
    {
      country: "Francúzsko",
      clues: [
        { type: "svg", label: "Stĺpik", ref: "b_fr" },
        { type: "svg", label: "Stĺp", ref: "l_fr_pole" },
        { type: "svg", label: "Zákruta", ref: "r_chev_bw" }
      ],
      explain: "Okrúhly biely stĺpik s červeným pásom, modrý štítok na stĺpe a modro-biele šípky = Francúzsko."
    },
    {
      country: "Poľsko",
      clues: [
        { type: "svg", label: "Stĺpik", ref: "b_pl" },
        { type: "svg", label: "Jazyk", ref: "l_pl" },
        { type: "svg", label: "Zákruta", ref: "r_chev_yb" }
      ],
      explain: "Biely stĺpik s červeným šikmým pruhom, prečiarknuté ł a žlto-čierne šípky = Poľsko."
    },
    {
      country: "Island",
      clues: [
        { type: "svg", label: "Stĺpik", ref: "b_is" },
        { type: "text", label: "Jazyk", text: "Reykjavík · Þingvellir (ð, þ)" },
        { type: "text", label: "Krajina", text: "Sopečný mach, žiadne lesy" }
      ],
      explain: "Celožltý stĺpik a unikátne písmená ð / þ jednoznačne určujú Island."
    },
    {
      country: "Írsko",
      clues: [
        { type: "svg", label: "Značka", ref: "r_ie" },
        { type: "text", label: "Nápis", text: "Baile Átha Cliath / Dublin (dvojjazyčné)" },
        { type: "text", label: "Premávka", text: "Jazdí sa vľavo, rýchlosť v km/h" }
      ],
      explain: "Žlté kosoštvorcové značky + angličtina s írčinou + jazda vľavo = Írsko."
    },
    {
      country: "Španielsko",
      clues: [
        { type: "svg", label: "Stĺpik", ref: "b_es" },
        { type: "svg", label: "Prechod", ref: "r_es_ped" },
        { type: "svg", label: "Zákruta", ref: "r_chev_bw" }
      ],
      explain: "Žltá odrazka v čiernom páse, 8 pruhov na značke prechodu a modro-biele šípky = Španielsko."
    },
    {
      country: "Rumunsko",
      clues: [
        { type: "svg", label: "Stĺp", ref: "l_ro" },
        { type: "text", label: "Jazyk", text: "Strada · Brașov · Constanța (ș, ț)" },
        { type: "text", label: "Doména", text: "www.firma.ro" }
      ],
      explain: "Bielo natretý spodok dierovaných stĺpov a písmená ș/ț sú typické pre Rumunsko."
    },
    {
      country: "Švajčiarsko",
      clues: [
        { type: "svg", label: "ŠPZ", ref: "p_ch" },
        { type: "svg", label: "Zákruta", ref: "r_chev_rw" },
        { type: "text", label: "Doména", text: "info@hotel.ch · nízka kamera" }
      ],
      explain: "Malá biela ŠPZ s krížom bez EÚ pruhu, doména .ch a červeno-biele šípky = Švajčiarsko."
    },
    {
      country: "Nórsko",
      clues: [
        { type: "svg", label: "Dodávka", ref: "p_no" },
        { type: "svg", label: "Jazyk", ref: "l_nodk" },
        { type: "text", label: "Cesta", text: "Žltá prerušovaná stredová čiara + fjordy" }
      ],
      explain: "Zelená ŠPZ na dodávkach, písmená ø/å a žltá stredová čiara = Nórsko."
    }
  ];

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && typeof raw.total === "number") return raw;
    } catch {}
    return { total: 0, correct: 0, streak: 0, mastered: {}, weights: {} };
  }

  const state = {
    data: loadState(),
    atlasCat: "all",
    quizCat: "all",
    quizCurrent: null,
    detCurrent: null
  };

  const shuffle = (arr) => {
    const c = [...arr];
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    renderStats();
  }

  function renderStats() {
    const masteredCount = Object.values(state.data.mastered).filter(Boolean).length;
    const acc = state.data.total > 0 ? Math.round((state.data.correct / state.data.total) * 100) : 0;
    document.getElementById("stat-streak").textContent = state.data.streak;
    document.getElementById("stat-mastered").textContent = masteredCount;
    document.getElementById("stat-count").textContent = METAS.length;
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
      if (btn.dataset.tab === "atlas") renderAtlas();
    });
  });

  // ===== FILTERS =====
  function buildFilterBar(containerId, getActive, onSelect) {
    const el = document.getElementById(containerId);
    el.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const b = document.createElement("button");
      b.className = "chip" + (getActive() === cat.id ? " active" : "");
      b.textContent = cat.label;
      b.addEventListener("click", () => {
        onSelect(cat.id);
        el.querySelectorAll(".chip").forEach((c, idx) => {
          c.classList.toggle("active", CATEGORIES[idx].id === cat.id);
        });
      });
      el.appendChild(b);
    });
  }

  const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label || id;

  // ===== TAB 1: ATLAS =====
  function renderAtlas() {
    const grid = document.getElementById("atlas-grid");
    grid.innerHTML = "";
    const items = state.atlasCat === "all" ? METAS : METAS.filter((m) => m.cat === state.atlasCat);
    items.forEach((m) => {
      const isM = !!state.data.mastered[m.id];
      const card = document.createElement("article");
      card.className = "meta-card" + (isM ? " mastered" : "");
      card.innerHTML = `
        <div class="meta-head">
          <span class="meta-country">${m.country}</span>
          <span class="meta-cat">${catLabel(m.cat)}</span>
        </div>
        <div class="svg-box">${m.svg}</div>
        <div class="meta-desc"><strong>${m.title}:</strong> ${m.desc}</div>
        <div class="meta-hook">💡 ${m.hook}</div>
        <button class="master-toggle ${isM ? "on" : ""}">${isM ? "✓ Ovládam" : "Označiť ako naučené"}</button>
      `;
      card.querySelector(".master-toggle").addEventListener("click", () => {
        state.data.mastered[m.id] = !state.data.mastered[m.id];
        saveState();
        renderAtlas();
      });
      grid.appendChild(card);
    });
  }

  // ===== TAB 2: SPACED-REPETITION QUIZ =====
  const quizCatEl = document.getElementById("quiz-cat");
  const quizSvgEl = document.getElementById("quiz-svg");
  const quizOptsEl = document.getElementById("quiz-options");
  const quizFbEl = document.getElementById("quiz-feedback");
  const quizNextEl = document.getElementById("quiz-next");

  function pickWeighted(pool) {
    const weights = pool.map((m) => {
      const w = state.data.weights[m.id] ?? 3;
      return state.data.mastered[m.id] ? Math.max(1, w * 0.5) : w;
    });
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) return pool[i];
    }
    return pool[0];
  }

  function nextQuiz() {
    const pool = state.quizCat === "all" ? METAS : METAS.filter((m) => m.cat === state.quizCat);
    let item = pickWeighted(pool);
    if (pool.length > 1 && state.quizCurrent && item.id === state.quizCurrent.item.id) {
      item = pickWeighted(pool.filter((x) => x.id !== item.id));
    }

    const otherCountries = shuffle(
      Array.from(new Set(METAS.map((m) => m.country))).filter((c) => c !== item.country)
    ).slice(0, 3);
    const options = shuffle([item.country, ...otherCountries]);

    state.quizCurrent = { item, options, answered: false };
    quizCatEl.textContent = catLabel(item.cat);
    quizSvgEl.innerHTML = item.svg;
    quizFbEl.innerHTML = "";
    quizNextEl.classList.add("hidden");
    quizOptsEl.innerHTML = "";

    options.forEach((country) => {
      const b = document.createElement("button");
      b.className = "opt-btn";
      b.textContent = country;
      b.addEventListener("click", () => answerQuiz(country, b));
      quizOptsEl.appendChild(b);
    });
  }

  function answerQuiz(chosen, btn) {
    if (state.quizCurrent.answered) return;
    state.quizCurrent.answered = true;
    const { item } = state.quizCurrent;
    const ok = chosen === item.country;

    state.data.total += 1;
    if (ok) {
      state.data.correct += 1;
      state.data.streak += 1;
      state.data.weights[item.id] = Math.max(1, (state.data.weights[item.id] ?? 3) - 1);
      if (state.data.weights[item.id] === 1) state.data.mastered[item.id] = true;
    } else {
      state.data.streak = 0;
      state.data.weights[item.id] = Math.min(8, (state.data.weights[item.id] ?? 3) + 2);
    }
    saveState();

    Array.from(quizOptsEl.children).forEach((el) => {
      el.disabled = true;
      if (el.textContent === item.country) el.classList.add("correct");
      else if (el === btn) el.classList.add("wrong");
    });

    quizFbEl.innerHTML = `
      <div class="fb-box ${ok ? "good" : "bad"}">
        <strong>${ok ? "✓ Presne!" : `✗ Správna odpoveď: ${item.country}`} — ${item.title}</strong>
        <span>${item.hook}</span>
      </div>
    `;
    quizNextEl.classList.remove("hidden");
  }

  quizNextEl.addEventListener("click", nextQuiz);

  // ===== TAB 3: DETECTIVE =====
  const detCluesEl = document.getElementById("det-clues");
  const detOptsEl = document.getElementById("det-options");
  const detFbEl = document.getElementById("det-feedback");
  const detNextEl = document.getElementById("det-next");

  function nextDetective() {
    const pool = state.detCurrent
      ? DETECTIVE_CASES.filter((c) => c.country !== state.detCurrent.c.country)
      : DETECTIVE_CASES;
    const c = pool[Math.floor(Math.random() * pool.length)];
    const allCountries = DETECTIVE_CASES.map((x) => x.country).filter((x) => x !== c.country);
    const options = shuffle([c.country, ...shuffle(allCountries).slice(0, 3)]);
    state.detCurrent = { c, answered: false };

    detCluesEl.innerHTML = c.clues.map((cl) => {
      if (cl.type === "svg") {
        const meta = METAS.find((m) => m.id === cl.ref);
        return `<div class="clue-tile"><span class="clue-label">${cl.label}</span>${meta ? meta.svg : ""}</div>`;
      }
      return `<div class="clue-tile"><span class="clue-label">${cl.label}</span><div class="clue-text">${cl.text}</div></div>`;
    }).join("");

    detFbEl.innerHTML = "";
    detNextEl.classList.add("hidden");
    detOptsEl.innerHTML = "";

    options.forEach((country) => {
      const b = document.createElement("button");
      b.className = "opt-btn";
      b.textContent = country;
      b.addEventListener("click", () => answerDetective(country, b));
      detOptsEl.appendChild(b);
    });
  }

  function answerDetective(chosen, btn) {
    if (state.detCurrent.answered) return;
    state.detCurrent.answered = true;
    const { c } = state.detCurrent;
    const ok = chosen === c.country;

    state.data.total += 1;
    if (ok) {
      state.data.correct += 1;
      state.data.streak += 1;
    } else {
      state.data.streak = 0;
    }
    saveState();

    Array.from(detOptsEl.children).forEach((el) => {
      el.disabled = true;
      if (el.textContent === c.country) el.classList.add("correct");
      else if (el === btn) el.classList.add("wrong");
    });

    detFbEl.innerHTML = `
      <div class="fb-box ${ok ? "good" : "bad"}">
        <strong>${ok ? "🎯 Výborný zásah!" : `✗ Bola to krajina: ${c.country}`}</strong>
        <span>${c.explain}</span>
      </div>
    `;
    detNextEl.classList.remove("hidden");
  }

  detNextEl.addEventListener("click", nextDetective);

  document.getElementById("reset-stats").addEventListener("click", () => {
    if (confirm("Vynulovať pokrok a naučené stopy?")) {
      state.data = { total: 0, correct: 0, streak: 0, mastered: {}, weights: {} };
      saveState();
      renderAtlas();
    }
  });

  // Init
  buildFilterBar("atlas-filters", () => state.atlasCat, (id) => { state.atlasCat = id; renderAtlas(); });
  buildFilterBar("quiz-filters", () => state.quizCat, (id) => { state.quizCat = id; nextQuiz(); });
  renderStats();
  renderAtlas();
  nextQuiz();
  nextDetective();

  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
