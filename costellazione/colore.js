/* I colori di sezione, rimessi in famiglia.
 *
 * MISURATO PRIMA DI TOCCARE: le quindici tinte di oggi vanno da
 * L 0.709 (vini) a L 0.880 (scorte) e da C 0.035 (diario, quasi grigio)
 * a C 0.207 (varie). Scarto 0.17 su tutte e due.
 *
 * E' questo che fa «giostra»: non sono una famiglia, sono quindici
 * colori scelti uno per volta. Messi insieme litigano, e su nero la
 * cosa peggiora perche' le piu' chiare bucano lo schermo mentre le
 * piu' scure spariscono.
 *
 * LA CURA non e' togliere il colore - Gaetano ne vuole di piu' - ma
 * dargli una regola: ogni sezione TIENE LA SUA TINTA, ma tutte alla
 * stessa luminosita' e alla stessa saturazione. Cosi' si riconoscono
 * ancora una per una e insieme stanno bene.
 */
export const LUCE = 0.80;   // piu' alta della media di oggi: su nero serve
export const CROMA = 0.13;  // sotto la media: niente fluorescenza

/* Le tinte, distanziate dove si pestavano: finanze, scorte e mie erano
   tutte e tre fra 84 e 86 gradi, cioe' lo stesso identico giallo. */
const TINTE = {
  home:306, liste:163, casa:233, mie:100, finanze:84, entrate:152, spese:22,
  scorte:66, vestiti:350, cene:40, varie:129, vini:294, voce:182, negozi:13,
};

/* Il diario resta grigio, ed e' un'eccezione voluta. Oggi ha C 0.035,
   cioe' e' quasi senza colore: portarlo a 0.13 come gli altri lo
   trasformerebbe in un azzurro, e il diario non e' una sezione come le
   altre - e' il registro di quello che hai fatto. Il grigio dice
   proprio questo. */
const NEUTRI = { diario: '#a8b4c4' };

/* oklch → sRGB. Se il colore esce dal gamut si abbassa la saturazione
   finche' ci rientra: meglio un colore un po' meno carico che uno
   sbagliato. */
function oklchHex(L, C, h) {
  for (let c = C; c >= 0; c -= 0.005) {
    const a = c * Math.cos(h * Math.PI / 180), b = c * Math.sin(h * Math.PI / 180);
    const l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s_ = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
    const r =  4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_;
    const g = -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_;
    const bl = -0.0041960863 * l_ - 0.7034186147 * m_ + 1.7076147010 * s_;
    if ([r, g, bl].every(v => v >= -0.001 && v <= 1.001)) {
      const g8 = v => {
        const x = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(v, 0) ** (1 / 2.4) - 0.055;
        return Math.round(Math.min(1, Math.max(0, x)) * 255).toString(16).padStart(2, '0');
      };
      return '#' + g8(r) + g8(g) + g8(bl);
    }
  }
  return '#ffffff';
}

export const PALETTE = {
  ...Object.fromEntries(Object.entries(TINTE).map(([n, h]) => [n, oklchHex(LUCE, CROMA, h)])),
  ...NEUTRI,
};

/* ── La stessa tavolozza, sobria ──
 *
 * «Meno cartoon» non e' un'impressione vaga: e' meno CROMA. A C 0,13 i
 * colori sono caramelle; a C 0,065 - la meta' esatta - la tinta si
 * riconosce ancora ma il colore smette di gridare, e quello che si
 * vede prima e' la forma, non la macchia.
 *
 * La luminosita' invece SALE (0,86): meno saturo e piu' chiaro resta
 * leggibile sul nero, mentre meno saturo e scuro sarebbe solo fango.
 */
export const SOBRIA = {
  ...Object.fromEntries(Object.entries(TINTE).map(([n, h]) => [n, oklchHex(0.86, 0.065, h)])),
  diario: '#c3c8cf',
};
export const FONDI_SOBRI = {
  ...Object.fromEntries(Object.entries(TINTE).map(([n, h]) => [n, oklchHex(0.26, 0.022, h)])),
  diario: '#1e2024',
};

/* Gli stessi colori molto piu' scuri: servono per i fondi delle
   pastiglie, dove un colore pieno su nero accecherebbe. */
export const FONDI = {
  ...Object.fromEntries(Object.entries(TINTE).map(([n, h]) => [n, oklchHex(0.30, 0.05, h)])),
  diario: '#262a30',
};

export const VECCHI = {
  home:'#c084fc', liste:'#34d399', casa:'#38bdf8', mie:'#ffd166', finanze:'#fbbf24',
  entrate:'#4ade80', spese:'#f87171', scorte:'#ffd166', vestiti:'#f472b6',
  cene:'#fb923c', varie:'#a3e635', vini:'#a78bfa', voce:'#2dd4bf',
  diario:'#94a3b8', negozi:'#fb7185',
};
