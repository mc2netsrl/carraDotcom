# Studio Carra – Scheda della homepage (passo 4)

**Data:** 04/12/2026 · **Versione:** rev. 3 (A+C «Il registro») · **Stato:** in attesa di approvazione di Claudio. Il codice parte solo dopo l'approvazione.
**Tela:** https://claude.ai/artifact/REFcJSVpnvHRvpTr34jVvv – riquadri «Homepage · desktop (rev. 3)», «Homepage · mobile (rev. 3)» e «Set di icone». Copia in `progetto/concept/`.

## Sistema
- **Font** (Google Fonts, licenza OFL, da servire dal sito per il GDPR): Familjen Grotesk 400–700 · Instrument Serif corsivo · IBM Plex Mono 400–500 (solo numeri ed etichette, mai sotto 12 px).
- **Colori:** bianco #FFFFFF · sezioni alternate #F3F2EF · antracite #141415 (hero, crisi, piede) · rosso logo #E30112 (righe, segni) · rosso testi e pulsanti #C10E1A · testo #1B1B1D / #3C3A37 · rosa chiaro #F2B8BC (solo il corsivo sui fondi scuri).
- **Segno ricorrente:** la doppia riga rossa di chiusura dei conti (`border-top: 5px double #E30112`) che chiude ogni sezione.
- **Titoli:** maiuscolo grotesk + parola di collegamento in corsivo serif (due scale).
- **Logo:** file attuale; versione bianca (emblema e scritta bianchi) sui fondi scuri.

## Sezioni
| # | Sezione | Fondo | Contenuto | Interazione / movimento |
|---|---|---|---|---|
| 1 | **Hero «Mantova a bilancio»** (rev. 3, sostituisce la lente) | foto a tutto schermo (3:2) | Foto notturna di Mantova dal lago; sul cielo l'H1 «NUMERI IN ORDINE. *decisioni* CHIARE.»; sulla linea dell'acqua la doppia riga rossa del saldo; sul riflesso le righe e le colonne DARE / AVERE del registro; in basso frase, 2 pulsanti, credito foto | Zoom lentissimo della foto; la riga rossa si disegna lungo l'orizzonte; le righe del registro compaiono sull'acqua una alla volta; leggera parallasse tra foto e registro al movimento del mouse/scroll. |
| 1b | **Tavole di Mantova** | bianco | 3 foto in altezza decrescente con didascalia numerata (TAV. I–III): Piazza Sordello, Palazzo Ducale, Sant'Andrea | Le foto entrano con una maschera dal basso e cambiano leggermente scala allo scroll. |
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

## Rev. 3 (04/12/2026)
- Richieste di Claudio: hero più d'impatto ma senza la lente; più immagini; set di icone personalizzato.
- **Icone:** 21 icone su griglia 24 px, tratto 1,5 px, angoli vivi; il dettaglio rosso è la parte «che chiude il conto». File SVG in `asset/icone/`. Usate in: dare/avere, valori dello studio, indice dei servizi, fasi della crisi, recapiti e come arrivare, pulsante appuntamento, area documenti.
- **Foto:** provenienza e licenze in `asset/foto/CREDITI.md`. Solo la foto della hero è già inserita; le altre 5 sono indicate con il link alla pagina Unsplash.
