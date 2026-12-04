# Studio Carra – prototipo della homepage

Prototipo HTML5 / CSS3 / JavaScript vanilla della homepage approvata (rev. 5, 04/12/2026). Nessun framework né libreria.

## Anteprima in locale
Serve un server web (le icone sono in uno sprite SVG esterno, che i browser non caricano da `file://`):

```bash
cd sito
php -S 127.0.0.1:8000     # oppure: python3 -m http.server 8000
```

Poi aprire http://127.0.0.1:8000. Con `php -S` funziona anche `invia.php` (l'email parte solo se il server ha `mail()` configurato).

## File
- `index.html` – homepage (un solo H1, dati strutturati `AccountingService`, Open Graph)
- `css/style.css` – stili; colori, font e misure come variabili CSS in `:root`
- `js/main.js` – testata che si riempie allo scroll, menu mobile (Esc per chiudere), parallasse della hero, comparsa delle sezioni, registro dare/avere, contatore 1950→1989, linea delle fasi della crisi, invio del modulo
- `invia.php` – riceve il modulo e invia l'email (validazione, campo esca anti-spam, risposta JSON)
- `assets/img/` – foto in WebP (800 e 1600 px), Sant'Andrea scontornata (960 e 1920 px), logo
- `assets/icone/sprite.svg` – 21 icone dello studio

## Verifiche fatte (04/12/2026, Chrome senza interfaccia)
- Larghezze 1920, 1440, 1280, 1024, 768, 390, 360 px: nessuno scorrimento orizzontale.
- Menu mobile: apertura, chiusura con Esc, `aria-expanded` aggiornato.
- Registro dare/avere: cambio della risposta al clic, `aria-pressed` aggiornato.
- Modulo: messaggio d'errore con campi vuoti; invio a `invia.php` con risposta JSON (in locale l'email non parte perché manca un server di posta, il messaggio d'errore appare correttamente).
- Con `prefers-reduced-motion` le animazioni sono spente e i contenuti visibili.

## Da verificare a mano
- Resa su Safari (iPhone/Mac) e Firefox; resa reale dei font.
- Invio reale delle email sullo spazio di prova (mittente `noreply@carradotcom.it`, SPF/DKIM).
- Lettura con screen reader.

## Prima della messa online
- **Font:** oggi arrivano da Google Fonts. Scaricarli (Familjen Grotesk, Instrument Serif, IBM Plex Mono – licenza OFL) in `assets/fonts/` e servirli dal sito per il GDPR.
- **Foto:** la foto di Mantova dal lago è a 1200 px: scaricare l'originale da https://unsplash.com/photos/GCsG5oomgjc. Crediti in `../asset/foto/CREDITI.md`.
- **Pagine collegate:** privacy, cookie, note legali, area documenti, pagine dei servizi (passo 8).
- **Testi normativi aggiornati:** da far confermare al cliente (vedi `../progetto/direzioni-creative.md`).
- **Logo:** è il file del sito attuale (PNG 465×81); serve una versione vettoriale. L'emblema va verificato (sembra quello dell'Ordine).

## Pubblicazione sullo spazio di prova (GitHub Actions)
Azione **«Pubblica sullo spazio di prova»** (`.github/workflows/pubblica-spazio-prova.yml`), avvio solo a mano da Actions → Run workflow:
- `controllo` (predefinita): rsync in prova, mostra cosa verrebbe caricato o cancellato, non tocca il server.
- `pubblica`: carica `sito/` via SSH + rsync; se si indica l'indirizzo dello spazio di prova, verifica che risponda 200 con la nuova homepage.

Nella copia pubblicata vengono aggiunti `<meta name="robots" content="noindex, nofollow">` e un `robots.txt` che blocca tutto; il README non viene caricato. rsync usa `--delete` ma non tocca `.htaccess`, `.well-known/` e `cgi-bin/` sul server.

Secret: `SG_HOST`, `SG_PORT`, `SG_USER`, `SG_SSH_KEY`, `SG_PATH` (obbligatorie), `SG_SSH_PASSPHRASE` (facoltativa). Se ne manca una, l'azione si ferma e dice quale.
