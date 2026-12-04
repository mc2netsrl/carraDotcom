# Studio Carra – Scheda della homepage (passo 4)

**Data:** 04/12/2026 · **Versione:** rev. 2 (A+C «Il registro») · **Stato:** in attesa di approvazione di Claudio. Il codice parte solo dopo l'approvazione.
**Tela:** https://claude.ai/artifact/REFcJSVpnvHRvpTr34jVvv – riquadri «Homepage · desktop (rev. 2)» e «Homepage · mobile (rev. 2)». Copia in `progetto/concept/`.

## Sistema
- **Font** (Google Fonts, licenza OFL, da servire dal sito per il GDPR): Familjen Grotesk 400–700 · Instrument Serif corsivo · IBM Plex Mono 400–500 (solo numeri ed etichette, mai sotto 12 px).
- **Colori:** bianco #FFFFFF · sezioni alternate #F3F2EF · antracite #141415 (hero, crisi, piede) · rosso logo #E30112 (righe, segni) · rosso testi e pulsanti #C10E1A · testo #1B1B1D / #3C3A37 · rosa chiaro #F2B8BC (solo il corsivo sui fondi scuri).
- **Segno ricorrente:** la doppia riga rossa di chiusura dei conti (`border-top: 5px double #E30112`) che chiude ogni sezione.
- **Titoli:** maiuscolo grotesk + parola di collegamento in corsivo serif (due scale).
- **Logo:** file attuale; versione bianca (emblema e scritta bianchi) sui fondi scuri.

## Sezioni
| # | Sezione | Fondo | Contenuto | Interazione / movimento |
|---|---|---|---|---|
| 1 | **Hero «Il registro sotto la lente»** | antracite, 900 px (100vh) | Logo, menu, «COMMERCIALISTI A MANTOVA · DAL 1989», H1 «NUMERI IN ORDINE. *decisioni* CHIARE.», frase, 2 pulsanti, doppia riga rossa «SALDO» | Sullo sfondo una nuvola di cifre sparse e inclinate (il disordine). Una **lente circolare con bordo rosso** segue il mouse: dentro, le stesse cifre diventano un registro ordinato con totali chiusi dalla doppia riga rossa. All'apertura la riga «saldo» si disegna da sinistra a destra e le cifre entrano sfumando. |
| 2 | **Dare e avere** | bianco | Registro con 4 voci (contabilità, crisi, consulenza, banca) → risposta dello studio | Clic sulla voce: la colonna «avere» cambia con dissolvenza; le righe del registro si tracciano entrando nella pagina. |
| 3 | **Lo studio** | #F3F2EF | «1989.» grande, frase, testo, titoli del Dott. Carra come righe di registro | Contatore 1950 → 1989 all'ingresso; righe che compaiono una dopo l'altra. |
| 4 | **Indice dei servizi** | bianco | 5 voci numerate con descrizione e freccia → pagine interne | Al passaggio del mouse la riga si sottolinea in rosso e la freccia avanza. |
| 5 | **Crisi d'impresa** | antracite | Titolo, testo con riferimento al D.Lgs. 14/2019 e agli incarichi del Tribunale, 4 fasi sulla linea rossa, invito al colloquio riservato | La linea rossa si allunga con lo scroll e accende le fasi una a una. |
| 6 | **Le persone** | bianco | 5 righe: nome, ruolo, email | Righe che entrano in sequenza. Ritratti da aggiungere quando ci saranno le foto. |
| 7 | **Contatti** | #F3F2EF | Indirizzo grande, telefono, email, PEC, come arrivare, mappa (caricata solo dopo il consenso), modulo (nome, email, telefono, messaggio, privacy) → `invia.php` | Messaggio di conferma senza ricaricare la pagina. |
| 8 | **Piede** | antracite | Doppia riga rossa, logo bianco, indirizzo, P.IVA, privacy, cookie, note legali, area documenti | — |

## Mobile (390 px)
- Hero alta 760 px, H1 su 4 righe a 64 px; la lente è ferma sopra le cifre e si sposta seguendo lo scroll (niente mouse).
- Menu a scomparsa (pulsante 44×44). Dare/avere diventa un elenco: il tocco apre la risposta sotto. Le fasi della crisi sono su una linea verticale.
- Contatti: pulsanti «Chiama» e «Scrivici» a tutta larghezza.

## Accessibilità e prestazioni
- La nuvola di cifre e la lente sono solo decorative (`aria-hidden`); con `prefers-reduced-motion` la lente resta ferma e le animazioni sono spente.
- Contrasti verificati sui colori scelti (testo bianco su #141415, #C10E1A su bianco).
- Animazioni in JavaScript vanilla (IntersectionObserver + requestAnimationFrame); niente librerie se non approvate.

## Note
- Le cifre dell'hero sono decorative e generate a caso: non rappresentano dati dello studio.
- Testi in bozza; i riferimenti normativi aggiornati sono elencati in `progetto/direzioni-creative.md`.
