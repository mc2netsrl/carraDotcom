# Studio Carra – Analisi del sito attuale

**Data:** 04/12/2026 · **Sito:** https://carradotcom.it (home + /documenti/)
**Come è stato visto:** pagina aperta nel browser (schermate a 800 px di larghezza), testo della pagina e stili calcolati letti dal browser. Non verificati: versione mobile, animazioni dello slider oltre al primo fotogramma.

## Fatti verificati (dal sito)
- **Studio Carra – Dottore Commercialista**, Mantova, attivo **dal 1989**.
- Consulenza amministrativa e tributaria (contabilità, bilanci, dichiarazioni) + consulenza specifica nelle **procedure concorsuali / crisi d'impresa**.
- Titolare **Dott. Luca Carra**: dottore commercialista (Ordine di Mantova n. 278/A), revisore legale (Registro n. 791189 – G.U. n. 50 del 25/06/1999), consulente tecnico del giudice, conciliatore presso la Camera di Commercio di Mantova, curatore e commissario in procedure concorsuali presso il Tribunale di Mantova.
- Team: Rag. Simonetta Brugnara e Rag. Claudia Roncaia (contabili amministrative), Ing. Renzo Gabriel Bonizzi (consulenza informatica), Dott.ssa Arianna Carra (segreteria e comunicazione).
- Valori dichiarati: professionalità e aggiornamento continuo · disponibilità costante · orientamento al problem solving.
- 11 aree di servizio: crisi d'impresa (giudiziale e stragiudiziale) · risanamento e ristrutturazione · consulenza e pianificazione gestionale (business plan, budget, startup) · contrattuale e societaria · bancaria e finanziaria · consulenze tecniche di parte · assistenza tributaria · contabile · amministrativa e fiscale · pratiche presso uffici · partnership interdisciplinari + supporto informatico.
- Sede: Corso Vittorio Emanuele II 83, scala A, 1° piano, 46100 Mantova · a 300 m dal Teatro Sociale · parcheggi Garage Centrale e Mondadori a meno di 50 m · indicazioni in auto, treno, aereo (Verona Catullo).
- Tel. 0376 326293 · Fax 0376 229352 · info@ / luca@ / simonetta@ / claudia@carradotcom.it · PEC luca.carra.cndc@odcecmn.legalmail.it · P.IVA 01502820200.
- Area **Documenti** protetta da password (WordPress).

## Osservazioni visive
- WordPress + WPBakery, pagina unica a sezioni impilate (≈7.700 px), menu: Home · Chi siamo · Team · Documenti · Contatti.
- Hero: slider a tutta pagina con foto stock di velocisti ai blocchi, schiarita, titolo in maiuscolo sottile: «Noi siamo il vostro punto di partenza» / «Un team professionale al servizio della tua azienda».
- Logo: emblema circolare rosso + «STUDIO CARRA / DOTTORE COMMERCIALISTA» in maiuscolo bastoni, rosso. L'emblema sembra quello della professione (Ordine dei commercialisti), non un segno proprio dello studio → **da verificare**.
- Colori: rosso #E00C20 (marchio, banda «I servizi»), grigio testo #666, nero, turchese #1CCDCA (accento del tema, estraneo al marchio), grigio-verde #324545.
- Font: Open Sans (sottile, maiuscolo) ovunque.
- Icone generiche (database, cerchio, matita) per i valori; servizi su due colonne con testo piccolo intorno a un'immagine circolare.

## Punti deboli
- Nessuna idea propria: hero stock + tre icone + elenco servizi = schema da tema.
- Testi piccoli e in maiuscolo sottile (poco leggibili); gerarchia debole.
- La specializzazione più distintiva (crisi d'impresa, incarichi del Tribunale) è sepolta in un elenco di 11 voci uguali.
- Nessuna foto reale dello studio o delle persone; nessuna immagine di Mantova.
- Turchese del tema in conflitto con il rosso del marchio.

## Contenuti da aggiornare (da verificare con il cliente – non è consulenza legale)
- «sovraindebitamento ex L. 3/2012»: la materia è oggi nel Codice della crisi d'impresa e dell'insolvenza (D.Lgs. 14/2019, in vigore dal 15/07/2022).
- «concordati fallimentari»: con il Codice il fallimento è diventato «liquidazione giudiziale».
- «Commissioni Tributarie»: dal 2022 «Corti di giustizia tributaria».
- Fax: tenerlo?

## Opportunità
1. Portare in primo piano la doppia anima: **lo studio di tutti i giorni** (contabilità, fisco) e **lo specialista delle situazioni difficili** (crisi, risanamento, perizie).
2. Radicamento a **Mantova**, centro storico, dal 1989: tono colto e locale.
3. Il **rosso del marchio** come unico accento deciso su neutri caldi (senza turchese).
4. Struttura per pagine (oggi tutto in una pagina): migliore per la ricerca su Google per servizio.

## Architettura proposta (bozza)
- **Home**
- **Lo studio** (storia, valori, sede)
- **Servizi** → pagine dedicate: Crisi d'impresa e risanamento · Fisco e contabilità · Consulenza aziendale e societaria · Banche e finanza · Perizie e consulenze tecniche
- **Persone** (team)
- **Contatti e come arrivare** (modulo + `invia.php`)
- **Area documenti** (accesso riservato: da decidere come gestirla senza WordPress)
- Privacy, cookie, note legali

Intenti di ricerca: «commercialista Mantova», «crisi d'impresa Mantova», «composizione negoziata della crisi Mantova», «sovraindebitamento Mantova», «perizie di stima Mantova».
CTA principale: contatto/appuntamento (telefono + modulo). CTA secondaria: «hai un'impresa in difficoltà? parliamone» verso la pagina crisi.
