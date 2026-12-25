/* Le quattro ipotesi, su nero.
 *
 * Due regole arrivate da Gaetano, e cambiano tutto in meglio:
 * fondo NERO pieno su tutta la pagina, e via il verde menta.
 *
 * Il verde menta era il colore di tutto: titoli, tasti, bordi, numeri.
 * Toglierlo obbliga alla disciplina che mancava - UN accento solo per
 * ipotesi, e tutto il resto in bianco caldo e grigi. Su nero un accento
 * solo e' elegante; quattro accenti sono una giostra, ed e' esattamente
 * quello che non ti piaceva.
 *
 * La tensione da sciogliere resta: il marchio e' fantascienza (tagli a
 * 45 gradi, occhi che brillano) e il contenuto e' domestico (la spesa,
 * le bollette). Ogni ipotesi la scioglie in un modo, e paga un prezzo
 * che e' scritto.
 */
export const STILI = [
  {
    id: 'comandi',
    nome: 'Sala comandi',
    sottotitolo: 'Il marchio comanda su tutto',
    titolo: "'Chakra Petch'", testo: "'IBM Plex Sans'", numeri: "'Chakra Petch'",
    peso: 600, spaziatura: '.02em', raggio: '.4rem',
    tratto: 1.6, cap: 'square', join: 'miter',
    // L'unico accento: il ciano degli occhi, preso dal logo.
    accento: '#3ad8ff',
    idea: `Tutto parla la lingua del logo: lettere squadrate, spalle piatte, angoli tagliati a 45 gradi. Chakra Petch ha lo stesso DNA di Audiowide ma si legge anche a corpo piccolo, dove Audiowide crolla. L'unico colore è il ciano degli occhi.`,
    prezzo: `È coerente e fa impressione. Ma una lista della spesa in carattere da cruscotto può sembrare il pannello di controllo del frigorifero invece di casa tua.`,
    per: `Se vuoi che l'app sia Jarvis dappertutto, non solo sulla porta.`,
  },
  {
    id: 'insegna',
    nome: 'L’insegna e la casa',
    sottotitolo: 'Fuori astronave, dentro casa',
    titolo: "'Fraunces'", testo: "'Inter'", numeri: "'Fraunces'",
    peso: 600, spaziatura: '-.01em', raggio: '1rem',
    tratto: 1.4, cap: 'round', join: 'round',
    accento: '#e9b872',
    consigliata: true,
    idea: `Il logo resta l'insegna sopra la porta: fantascienza, luminoso, intoccato. Dentro, l'app è calda ed editoriale. Fraunces è un graziato moderno dal tratto morbido, fatto apposta per non sembrare un documento d'ufficio. L'accento è un ottone caldo, che sul nero è la cosa più elegante che ci sia.`,
    prezzo: `Le due lingue non devono scontrarsi: il marchio può stare SOLO nel banner, mai dentro il contenuto. Serve disciplina, e un graziato va curato nelle misure.`,
    per: `Se Jarvis ti accoglie e poi si fa da parte per far vedere le tue cose.`,
  },
  {
    id: 'morbido',
    nome: 'Morbido moderno',
    sottotitolo: 'Tondo, pieno, da leggere da lontano',
    titolo: "'Outfit'", testo: "'DM Sans'", numeri: "'Outfit'",
    peso: 600, spaziatura: '-.02em', raggio: '1.35rem',
    tratto: 0, cap: 'round', join: 'round',
    accento: '#b9a8ff', duotone: true,
    idea: `Geometrico e arrotondato ovunque, icone piene a due toni. È la lingua che parlano quasi tutte le app di oggi, e la parlano perché funziona: si legge da lontano, in cucina, con le mani sporche. Accento lilla chiaro, che sul nero resta morbido senza spegnersi.`,
    prezzo: `È anche la più anonima delle quattro: bella, pulita, e uguale a tante altre. Il carattere del marchio ci va a perdere.`,
    per: `Se conta più la leggibilità a colpo d'occhio che l'identità.`,
  },
  {
    id: 'numeri',
    nome: 'Numeri grandi',
    sottotitolo: 'Svizzero, i dati in faccia',
    titolo: "'Space Grotesk'", testo: "'Inter'", numeri: "'Space Mono'",
    peso: 700, spaziatura: '-.03em', raggio: '.6rem',
    tratto: 2, cap: 'butt', join: 'miter',
    // Qui l'accento e' il bianco: il colore lo usa solo l'allarme.
    accento: '#ffffff', allarme: '#ff5a5a',
    idea: `I numeri comandano la pagina: i soldi in tasca e le cose da comprare si leggono da due metri. Qui l'accento è il bianco puro, e il colore compare solo quando c'è un allarme — così una cosa rossa vuol dire davvero qualcosa.`,
    prezzo: `Ottimo per Finanze e Scorte, severo per Vini e Cene: le pagine leggere rischiano di sembrare un estratto conto.`,
    per: `Se l'app la apri soprattutto per sapere quanto hai speso e cosa manca.`,
  },
];
