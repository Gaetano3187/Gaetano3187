/* ── LA COSTELLAZIONE: dove stanno i nodi, e quanto distano ──
 *
 * La domanda di Gaetano e' «sarebbe adattabile?». Non si risponde a
 * occhio: si risponde con la distanza fra i nodi e con la dimensione
 * del bersaglio da toccare.
 *
 * I due riferimenti non sono miei: Apple chiede almeno 44x44 punti per
 * un bersaglio toccabile, Google 48x48 dp. Sotto quella misura il dito
 * sbaglia, e non e' un'opinione.
 *
 * Qui dentro NON c'e' nessuna misura scritta a mano: le posizioni si
 * calcolano, e la pagina misura il risultato. Se un giorno aggiungo una
 * sezione, il numero cambia da solo.
 */

export const QUADRO = { w: 335, h: 400 };   // lo spazio dentro il telefono

/* Le sezioni, nell'ordine in cui contano. Le prime sei sono quelle che
   si usano ogni giorno; le altre nove esistono ma si aprono di rado. */
export const SEZIONI = [
  { id:'voce',    segno:'parla',     eti:'Parla' },
  { id:'liste',   segno:'carrello',  eti:'Lista' },
  { id:'spese',   segno:'scontrino', eti:'Spese' },
  { id:'scorte',  segno:'scorte',    eti:'Dispensa' },
  { id:'finanze', segno:'finanze',   eti:'Finanze' },
  { id:'vini',    segno:'vini',      eti:'Cantina' },
  // ── da qui in giu', le sezioni di contorno ──
  { id:'entrate', segno:'entrate',   eti:'Entrate' },
  { id:'casa',    segno:'casa',      eti:'Casa' },
  { id:'cene',    segno:'cene',      eti:'Cene' },
  { id:'vestiti', segno:'vestiti',   eti:'Vestiti' },
  { id:'varie',   segno:'varie',     eti:'Varie' },
  { id:'negozi',  segno:'negozi',    eti:'Negozi' },
  { id:'mie',     segno:'mie',       eti:'Mie' },
  { id:'diario',  segno:'diario',    eti:'Diario' },
  { id:'home',    segno:'home',      eti:'Riepilogo' },
];

/* Dispone n nodi: uno al centro (Jarvis) e gli altri su uno o due
   anelli ellittici - ellittici perche' un telefono e' piu' alto che
   largo, e un anello circolare sprecherebbe l'altezza.
   Il secondo anello e' ruotato di mezzo passo rispetto al primo, che e'
   il modo piu' semplice di tenere i nodi lontani fra loro. */
export function disponi(n) {
  const cx = QUADRO.w / 2, cy = QUADRO.h / 2;
  const nodi = [{ id:'jarvis', eti:'Jarvis', x:cx, y:cy, centro:true }];
  const quanti = Math.min(n, SEZIONI.length);

  // Un anello solo fino a sette nodi, due oltre: con otto o piu' su un
  // anello solo il passo scende sotto il bersaglio minimo.
  const anelli = quanti <= 7
    ? [{ quanti, rx: 118, ry: 145, giro: -Math.PI / 2 }]
    : [{ quanti: Math.min(5, quanti),  rx: 72,  ry: 86,  giro: -Math.PI / 2 },
       { quanti: quanti - 5,           rx: 136, ry: 162, giro: -Math.PI / 2 + Math.PI / (quanti - 5) }];

  let k = 0;
  for (const a of anelli) {
    for (let i = 0; i < a.quanti; i++, k++) {
      const t = a.giro + (2 * Math.PI * i) / a.quanti;
      nodi.push({ ...SEZIONI[k], x: cx + a.rx * Math.cos(t), y: cy + a.ry * Math.sin(t) });
    }
  }
  return nodi;
}

/* I fili. Ogni nodo al centro, piu' qualche filo fra vicini: e' quello
   che nella foto fa «rete» invece di «ruota di bicicletta». */
export function fili(nodi) {
  const f = [];
  const c = nodi[0];
  for (let i = 1; i < nodi.length; i++) f.push([c, nodi[i]]);
  for (let i = 1; i < nodi.length; i++) {
    for (let j = i + 1; j < nodi.length; j++) {
      const d = Math.hypot(nodi[i].x - nodi[j].x, nodi[i].y - nodi[j].y);
      if (d < 105) f.push([nodi[i], nodi[j]]);
    }
  }
  return f;
}

/* LA MISURA che risponde alla domanda. */
export function misura(nodi, lato) {
  let min = Infinity, coppia = null;
  for (let i = 0; i < nodi.length; i++)
    for (let j = i + 1; j < nodi.length; j++) {
      const d = Math.hypot(nodi[i].x - nodi[j].x, nodi[i].y - nodi[j].y);
      if (d < min) { min = d; coppia = [nodi[i], nodi[j]]; }
    }
  /* Il bersaglio utile non e' il cerchio disegnato: e' quanto spazio ha
     il dito prima di beccare il vicino. Due nodi a distanza d si
     spartiscono d, quindi il bersaglio e' d (centro-centro), e il
     disegno non puo' essere piu' largo di d senza sovrapporsi. */
  return {
    minima: Math.round(min),
    lato,
    stretti: nodi.reduce((s, a, i) => {
      let vicino = Infinity;
      nodi.forEach((b, j) => { if (i !== j) vicino = Math.min(vicino, Math.hypot(a.x-b.x, a.y-b.y)); });
      return s + (vicino < 44 ? 1 : 0);
    }, 0),
    coppia: coppia ? `${coppia[0].eti || 'Jarvis'} ↔ ${coppia[1].eti || 'Jarvis'}` : '',
  };
}
