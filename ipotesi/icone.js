/* Le icone, disegnate quattro volte.
 *
 * Non basta cambiare il carattere: un'icona a tratto sottile e
 * arrotondato accanto a un titolo squadrato stona, e viceversa. Qui
 * ogni ipotesi ha il suo alfabeto, sulla stessa griglia 24x24.
 *
 * ANGOLARE: rette e diagonali a 45 gradi, nessuna curva (e' la lingua
 * del marchio). TONDO: raccordi morbidi, estremita' arrotondate.
 * PIENO: una forma tenue dietro e un segno solido davanti.
 */

// ── angolare: per «Sala comandi» e «Numeri grandi» ──
export const ANGOLARE = {
  chat:      'M3 5h18v11H9l-5 4v-4H3z M7 9h10 M7 12.5h6',
  microfono: 'M12 3l3 3v6l-3 3-3-3V6z M6 11v2l6 5 6-5v-2 M12 18v3 M8 21h8',
  scontrino: 'M5 3h14v18l-2.5-2-2.5 2-2-2-2 2-2.5-2L5 21z M8.5 8h7 M8.5 12h7 M8.5 16h4',
  bolletta:  'M13 2L4 14h6l-1 8 9-12h-6z',
  calice:    'M6 3h12l-1.5 7L12 13l-4.5-3z M12 13v6 M8 21h8',
  borsello:  'M3 7h18v13H3z M3 7l3-4h12l3 4 M8 11h3',
  carrello:  'M2 4h3l3 11h10l3-8H7 M9 19l1.5 1.5L12 19 M16 19l1.5 1.5L19 19',
};

// ── tondo: per «L'insegna e la casa» ──
export const TONDO = {
  chat:      'M21 11.5a8.5 7.5 0 0 1-8.5 7.5 9 9 0 0 1-3.2-.6L4 20l1.3-3.8A7.3 7.3 0 0 1 4 11.5 8.5 7.5 0 0 1 12.5 4 8.5 7.5 0 0 1 21 11.5Z M9 10h7 M9 13.5h4',
  microfono: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z M5.5 11.5a6.5 6.5 0 0 0 13 0 M12 18.5V21 M8.5 21h7',
  scontrino: 'M6 3.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16.8a.6.6 0 0 1-.95.5L15 19.3l-1.6 1.2a.9.9 0 0 1-1.1 0L10.7 19.3 9 20.8a.6.6 0 0 1-1-.5Z M9.5 8h5 M9.5 12h5 M9.5 15.5h3',
  bolletta:  'M13.2 2.4a.4.4 0 0 1 .7.4L12.4 9h5.2a.5.5 0 0 1 .4.8l-8 11.3a.4.4 0 0 1-.7-.4L10.8 14H5.6a.5.5 0 0 1-.4-.8Z',
  calice:    'M6.5 3.5h11a.5.5 0 0 1 .5.6l-1 6.2a5.1 5.1 0 0 1-10 0l-1-6.2a.5.5 0 0 1 .5-.6Z M12 16v4.5 M8.5 20.5h7',
  borsello:  'M4.5 7.5h15a1 1 0 0 1 1 1.1l-1 10a1.5 1.5 0 0 1-1.5 1.4h-12A1.5 1.5 0 0 1 4.5 18.6l-1-10a1 1 0 0 1 1-1.1Z M8.5 7.5a3.5 3.5 0 0 1 7 0',
  carrello:  'M2.5 4.5h2.2a1 1 0 0 1 1 .8L8 15.2a1 1 0 0 0 1 .8h8.4a1 1 0 0 0 1-.75l1.7-6.5a.6.6 0 0 0-.6-.75H6.3 M10 19.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z M19 19.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
};

/* ── pieno a due toni: per «Morbido moderno» ──
   Due pezzi: `dietro` e' la macchia tenue, `davanti` il segno solido. */
export const PIENO = {
  chat:      { dietro:'M12 3.5c-5 0-8.5 3.1-8.5 7.2 0 2 .9 3.8 2.4 5.1L5 20.5l4.6-2a11 11 0 0 0 2.4.3c5 0 8.5-3.1 8.5-7.1S17 3.5 12 3.5Z', davanti:'M8.5 9.5h7v1.6h-7z M8.5 12.7h4.4v1.6H8.5z' },
  microfono: { dietro:'M5 10.5h14v1.2a7 7 0 0 1-14 0Z', davanti:'M12 2.6a3.4 3.4 0 0 1 3.4 3.4v6a3.4 3.4 0 0 1-6.8 0V6A3.4 3.4 0 0 1 12 2.6Z M11.1 17.8h1.8V21h-1.8z M8.2 20.1h7.6v1.7H8.2z' },
  scontrino: { dietro:'M6 2.5h12v18.1c0 .7-.8 1.1-1.3.6l-1.6-1.4-1.6 1.4a1 1 0 0 1-1.3 0l-1.6-1.4-1.6 1.4c-.6.5-1.4.1-1.4-.6Z', davanti:'M9 7.4h6v1.6H9z M9 11.2h6v1.6H9z M9 15h3.6v1.6H9z' },
  bolletta:  { dietro:'M14.4 2 4.6 14.2h5.1L9 22l10-12.4h-5.3z', davanti:'M12.4 6.6 8.9 11h3.1l-.6 4.3 3.6-4.6h-3.2z' },
  calice:    { dietro:'M5.8 3h12.4l-1.1 7a5.4 5.4 0 0 1-10.2 0z', davanti:'M11.1 13.6h1.8V20h-1.8z M7.8 19.3h8.4V21H7.8z' },
  borsello:  { dietro:'M4 7h16l-1 12.3a1.8 1.8 0 0 1-1.8 1.7H6.8A1.8 1.8 0 0 1 5 19.3Z', davanti:'M8.1 7.6a3.9 3.9 0 0 1 7.8 0h-1.8a2.1 2.1 0 0 0-4.2 0z M15 12.4h3.2v1.8H15z' },
  carrello:  { dietro:'M6.2 7.6h14.2a.7.7 0 0 1 .7.9l-1.8 6.9a1.3 1.3 0 0 1-1.3 1H8.9z', davanti:'M1.8 3.6h3a1.3 1.3 0 0 1 1.3 1l2.6 11.1a1.3 1.3 0 0 0 1.3 1h8.6v1.8h-8.9a3 3 0 0 1-2.9-2.3L4.1 5.4H1.8z M10.4 20.2a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z M19.3 20.2a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0Z' },
};

export function alfabetoDi(stile) {
  if (stile.duotone) return { tipo:'pieno', segni: PIENO };
  if (stile.cap === 'round') return { tipo:'tratto', segni: TONDO };
  return { tipo:'tratto', segni: ANGOLARE };
}
