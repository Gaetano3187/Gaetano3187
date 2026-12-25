/* Tre alfabeti nuovi per la base morbida. Tutti su griglia 24x24.
 *
 * Non sono tre varianti dello stesso disegno: sono tre modi diversi di
 * stare sul nero, e si comportano in modo diverso col colore, che e'
 * la cosa che Gaetano sta decidendo.
 *
 *   PIENO     una forma sola, piena, tinta. Il colore e' il segno.
 *   CONTORNO  tratto 2 tondo, aperto. Il colore e' una linea: piu' leggero.
 *   PASTIGLIA segno bianco dentro una targhetta del colore della sezione.
 *             E' quello che porta piu' colore sullo schermo.
 */

// ── 1. pieno: una forma sola, niente contorno ──
export const PIENO = {
  chat:      'M12 3.2c-5.1 0-9.2 3.3-9.2 7.5 0 2.2 1.2 4.2 3 5.6l-.9 4.3a.5.5 0 0 0 .72.55l4.3-2.3q1 .15 2.08.15c5.1 0 9.2-3.4 9.2-7.6S17.1 3.2 12 3.2Zm-3.6 5.9h7.2a.9.9 0 0 1 0 1.8H8.4a.9.9 0 0 1 0-1.8Zm0 3.6h4.3a.9.9 0 0 1 0 1.8H8.4a.9.9 0 0 1 0-1.8Z',
  microfono: 'M12 2.4a3.5 3.5 0 0 1 3.5 3.5v5.6a3.5 3.5 0 0 1-7 0V5.9A3.5 3.5 0 0 1 12 2.4ZM5.4 10.2a1 1 0 0 1 1 1 5.6 5.6 0 0 0 11.2 0 1 1 0 1 1 2 0 7.6 7.6 0 0 1-6.6 7.5v1.4h2.6a1 1 0 0 1 0 2H8.4a1 1 0 0 1 0-2H11v-1.4a7.6 7.6 0 0 1-6.6-7.5 1 1 0 0 1 1-1Z',
  scontrino: 'M6.4 2.4h11.2a1.2 1.2 0 0 1 1.2 1.2v16.9a1 1 0 0 1-1.6.8l-1.9-1.4-1.6 1.2a1.3 1.3 0 0 1-1.5 0l-1.6-1.2-1.6 1.2a1.3 1.3 0 0 1-1.5 0l-1.6-1.2-.3.2a1 1 0 0 1-1.6-.8V3.6a1.2 1.2 0 0 1 1.2-1.2Zm2.3 5a.9.9 0 0 0 0 1.8h6.6a.9.9 0 0 0 0-1.8Zm0 3.8a.9.9 0 0 0 0 1.8h6.6a.9.9 0 0 0 0-1.8Zm0 3.8a.9.9 0 0 0 0 1.8h3.6a.9.9 0 0 0 0-1.8Z',
  bolletta:  'M14.1 2.2a.7.7 0 0 1 1.2.72L13.4 9.4h4.3a.9.9 0 0 1 .72 1.44l-8.5 11.1a.7.7 0 0 1-1.24-.6l1.7-6.6H6.3a.9.9 0 0 1-.73-1.43Z',
  calice:    'M6.1 2.9h11.8a1 1 0 0 1 1 1.14l-.95 6.1a5.95 5.95 0 0 1-4.95 5v4.96h2.6a1 1 0 0 1 0 2H8.4a1 1 0 0 1 0-2H11v-4.96a5.95 5.95 0 0 1-4.95-5l-.95-6.1a1 1 0 0 1 1-1.14Z',
  borsello:  'M12 2.6a4.2 4.2 0 0 0-4.2 4.2v.6H4.4a1.4 1.4 0 0 0-1.4 1.52l.98 11a2.2 2.2 0 0 0 2.2 2h11.64a2.2 2.2 0 0 0 2.2-2l.98-11A1.4 1.4 0 0 0 19.6 7.4h-3.4v-.6A4.2 4.2 0 0 0 12 2.6Zm0 2a2.2 2.2 0 0 1 2.2 2.2v.6H9.8v-.6A2.2 2.2 0 0 1 12 4.6Z',
  carrello:  'M2.6 3.1a1 1 0 0 0 0 2h1.7l2.8 11.6a2.6 2.6 0 0 0 2.53 2h8.5a1 1 0 0 0 0-2h-8.5a.6.6 0 0 1-.58-.46l-.2-.84h9.1a2 2 0 0 0 1.94-1.52l1.5-6A1.5 1.5 0 0 0 19.94 6H6.76l-.4-1.66A1.6 1.6 0 0 0 4.8 3.1Zm7.2 16.3a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Zm9 0a1.6 1.6 0 1 1-3.2 0 1.6 1.6 0 0 1 3.2 0Z',
};

// ── 2. contorno tondo, tratto 2 ──
export const CONTORNO = {
  chat:      'M20.5 10.7c0 3.7-3.8 6.7-8.5 6.7a10 10 0 0 1-2.4-.3L5 19.4l1.2-3.6a6.3 6.3 0 0 1-2.7-5.1C3.5 7 7.3 4 12 4s8.5 3 8.5 6.7Z M8.7 9.4h6.6 M8.7 12.6h4',
  microfono: 'M12 3.4a2.9 2.9 0 0 1 2.9 2.9v5.4a2.9 2.9 0 0 1-5.8 0V6.3A2.9 2.9 0 0 1 12 3.4Z M6 11.1a6 6 0 0 0 12 0 M12 17.6v3 M9 20.6h6',
  scontrino: 'M6.6 4.1a1 1 0 0 1 1-1h8.8a1 1 0 0 1 1 1v15.7a.6.6 0 0 1-.95.5l-1.75-1.3-1.5 1.1a1 1 0 0 1-1.2 0l-1.5-1.1-1.5 1.1a1 1 0 0 1-1.2 0l-.25-.2Z M9.4 8.2h5.2 M9.4 12h5.2 M9.4 15.6h3',
  bolletta:  'M13.6 3.2 6.6 13.3h4.9l-1.1 7.5 7-10.1h-4.9Z',
  calice:    'M6.6 4h10.8l-.9 5.9a5 5 0 0 1-9.9 0Z M12 15.3v5.1 M9 20.4h6',
  borsello:  'M4.6 8.2h14.8l-.9 10.6a1.9 1.9 0 0 1-1.9 1.7H7.4a1.9 1.9 0 0 1-1.9-1.7Z M8.6 8.2V7a3.4 3.4 0 0 1 6.8 0v1.2',
  carrello:  'M3 4.3h2.1l2.7 11.1a1.6 1.6 0 0 0 1.55 1.2h8.2a1.6 1.6 0 0 0 1.55-1.2l1.4-5.6A1 1 0 0 0 19.5 8.5H6.3 M10 20a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z M18.6 20a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z',
};

/* ── 3. pastiglia: il segno BIANCO dentro una targhetta tinta.
   Il disegno e' lo stesso del pieno, ma rimpicciolito dentro la
   targhetta: cosi' il colore e' una superficie, non una linea - ed e'
   il modo che ne porta di piu' sullo schermo. */
export const PASTIGLIA = PIENO;

export const ALFABETI = {
  pieno:     { nome:'Pieno',     segni:PIENO,    nota:'Una forma sola, piena, del colore della sezione. Il colore È il segno.' },
  contorno:  { nome:'Contorno',  segni:CONTORNO, nota:'Tratto tondo da 2. Più leggero e arioso: il colore è una linea sottile.' },
  pastiglia: { nome:'Pastiglia', segni:PASTIGLIA,nota:'Segno bianco dentro una targhetta tinta. È quello che porta più colore.' },
};
