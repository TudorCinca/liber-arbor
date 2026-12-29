# LIBER ARBOR
## The Esoteric Knowledge Engine

**LIBER ARBOR** è un'applicazione web interattiva per lo studio comparativo di:
- Kabbalah ebraica tradizionale
- Sepher Yetzirah
- Qabalah ermetica (Golden Dawn)
- Thelema / Aleister Crowley
- Tarot of Thoth (Crowley/Harris)
- Albero della Vita (10 Sephiroth + 22 sentieri)

> *Explore the Tree. Understand the Paths. Unveil the Symbols.*

## Caratteristiche principali (MVP)

- **Dashboard** con Albero della Vita centrale, accesso rapido ai 22 Arcani, contemplazione del giorno, cronologia e diario.
- **Albero della Vita interattivo (SVG)**: selezione Sephiroth/sentieri, zoom/pan, evidenziazione categorie (Madri/Doppie/Semplici), Da'at opzionale.
- **10 Sephiroth** complete con schede: tradizione, ermetismo, lettura thelemica, quattro mondi, sentieri collegati, fonti, riflessione.
- **22 Sentieri** con lettera ebraica, attribuzione GD/Thoth, arcano, connessioni, note Sepher Yetzirah e Crowley.
- **22 Arcani Maggiori (Tarot di Thoth)** con nomenclatura originale, differenze rispetto a RWS, collegamenti a lettera/sentiero.
- **Sepher Yetzirah**: 32 vie, 3 Madri, 7 Doppie, 12 Semplici, note su varianti testuali.
- **Lettere ebraiche**: valori, finali, categoria, significato, attribuzioni, collegamenti.
- **Crowley & Thelema**: contesto, Liber AL, Magick, testi principali.
- **Corrispondenze** con profili di tradizione attivabili e vista comparativa.
- **Gematria**: Mispar Hechrechi, Gadol, Siduri, Katan; scomposizione e cronologia locale.
- **Knowledge Graph** interattivo (Cytoscape) generato dai dati.
- **Biblioteca** con catalogo curato e risorse personali locali.
- **Percorsi di studio** con progressione salvata localmente.
- **Diario Magico** (localStorage) con tag, collegamenti, esportazione Markdown/JSON.
- **Oracle**: assistente locale basato sul dataset (offline). Supporto opzionale per endpoint OpenAI-compatible configurato dall'utente.
- **Impostazioni**: tema notte/pergamena, profili tradizione, backup/import JSON, reset.

## Principi editoriali

- Distinzione esplicita tra **Kabbalah ebraica**, **Qabalah ermetica** e **Thelema**.
- Corrispondenze trattate come attribuzioni di tradizione (non identità storiche automatiche).
- Nessuna citazione inventata; riferimenti bibliografici indicativi e dichiarati.
- Divergenze documentate (es. Adjustment/Justice, Lust/Strength, The Aeon/Judgement, note su Tzaddi/Tav).
- Contenuti spirituali/esoterici presentati come tradizioni/interpretazioni, non come fatti scientifici.

## Stack tecnico

- **Frontend:** React 19 + TypeScript + Vite
- **Stili:** Tailwind CSS v4 + CSS custom (palette tema)
- **Routing:** React Router
- **Icone:** Lucide React
- **Animazioni:** Framer Motion (disponibile) + CSS animations
- **Grafo:** Cytoscape.js
- **Persistenza locale:** localStorage (diario, preferiti, cronologia, progresso, impostazioni)
- **Test:** Vitest + Testing Library

## Struttura progetto

```text
liber-arbor/
  public/
    favicon.svg
  src/
    components/
      Layout.tsx
      TreeOfLife.tsx
    data/
      traditions.ts
      sephiroth.ts
      letters.ts
      paths.ts
      tarot.ts
      books.ts
      studyPaths.ts
      index.ts
    hooks/
      useStore.tsx
    pages/
      Dashboard.tsx
      TreePage.tsx
      SephirothPage.tsx
      PathsPage.tsx
      TarotPage.tsx
      SepherYetzirahPage.tsx
      LettersPage.tsx
      CrowleyThelemaPage.tsx
      CorrespondencesPage.tsx
      GematriaPage.tsx
      GraphPage.tsx
      LibraryPage.tsx
      StudyPage.tsx
      JournalPage.tsx
      OraclePage.tsx
      SettingsPage.tsx
    types/
      index.ts
    test/
      setup.ts
      smoke.test.tsx
    App.tsx
    main.tsx
    index.css
  index.html
  package.json
  vite.config.ts
  tsconfig.json
```

## Avvio

### Requisiti
- Node.js 18+ (consigliato 20+)
- npm

### Installazione
```bash
cd liber-arbor
npm install
```

### Sviluppo
```bash
npm run dev
```
Apri l'URL mostrato da Vite (di default `http://localhost:5173`).

### Build produzione
```bash
npm run build
npm run preview
```

### Test
```bash
npm run test
```

## Note su Oracle / AI

- **Default:** modalità locale, nessuna API key richiesta.
- **Opzionale:** endpoint OpenAI-compatible configurabile da Impostazioni.
- La chiave API, se inserita, è salvata nel localStorage del browser (solo locale). Per un deployment reale è consigliato un backend/proxy.
- Oracle non deve essere usato come autorità storica/filologica finale.

## Limitazioni note (MVP)

- Nessuna immagine ufficiale del Tarot di Thoth inclusa (copyright). Sono presenti placeholder/schede simboliche.
- Il database è curato ma non esaustivo come un'edizione critica accademica completa.
- Il motore Oracle locale è rule-based/search-based (non LLM).
- Nessun backend/DB server richiesto per l'MVP: persistenza locale nel browser.
- Per sincronizzazione multi-dispositivo o multiutente servirebbe backend + auth + DB (Prisma/PostgreSQL).

## Estensioni future suggerite

- Backend Node.js + Prisma + PostgreSQL/SQLite per dati e utenti.
- Import di immagini personali per i mazzi (con metadati licenza).
- Edizione comparativa delle recensioni del Sepher Yetzirah (testo a fronte).
- Citazioni con riferimento pagina/edizione verificato.
- Esportazione PDF reale del diario.
- Test E2E (Playwright) e accessibilità approfondita.

## Licenza / contenuti

Il codice di questo progetto è destinato a uso di sviluppo/studio. I nomi di opere e autori citati appartengono ai rispettivi titolari; verifica diritti e licenze prima di distribuire testi o immagini di terzi.
