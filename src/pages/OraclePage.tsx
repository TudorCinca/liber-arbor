import { useState } from 'react';
import { Link } from 'react-router-dom';
import { searchAll, sephiroth, paths, tarotCards, hebrewLetters, sephirahMap, letterMap, getTarotForPath } from '../data';
import { useStore } from '../hooks/useStore';

type Msg = { role: 'user' | 'oracle'; text: string; refs?: { label: string; route: string }[] };

function localOracleAnswer(question: string): { text: string; refs: { label: string; route: string }[] } {
  const q = question.toLowerCase();
  const refs: { label: string; route: string }[] = [];
  const addRef = (label: string, route: string) => { if (!refs.some(r => r.route === route)) refs.push({ label, route }); };

  // direct entity matches
  const seph = sephiroth.find(s => q.includes(s.name.toLowerCase()) || q.includes(s.meaning.toLowerCase().split('/')[0].trim()));
  const card = tarotCards.find(t => q.includes(t.name.toLowerCase()) || q.includes(t.nameIt.toLowerCase()));
  const letter = hebrewLetters.find(l => q.includes(l.name.toLowerCase()) || q.includes(l.hebrew));
  const pathMatch = q.match(/sentiero\s*(\d+)/i) || q.match(/path\s*(\d+)/i);
  const path = pathMatch ? paths.find(p => p.number === Number(pathMatch[1])) : paths.find(p => letter && p.hebrewLetterId === letter.id);

  // intent heuristics
  const wantsDiff = /differen|rws|rider|confront|vs\b|divers/.test(q);
  const wantsGematria = /gematria|numero|valore/.test(q);
  const wantsThelema = /thelema|crowley|aeon|volontà|will|liber al/.test(q);
  const wantsSepher = /sepher|yetzirah|madri|doppie|semplici|32 vie/.test(q);

  const parts: string[] = [];

  if (seph) {
    addRef(seph.name, `/sephiroth/${seph.id}`);
    parts.push(`**${seph.name}** (${seph.hebrew}, ${seph.meaning}) è la Sephirah ${seph.number} sul Pilastro ${seph.pillar}.`);
    parts.push(`**Sintesi:** ${seph.description}`);
    parts.push(`**Lettura ermetica:** ${seph.hermetic}`);
    parts.push(`**Lettura thelemica:** ${seph.thelemic}`);
    const pths = paths.filter(p => p.connects.includes(seph.id));
    if (pths.length) {
      parts.push(`**Sentieri collegati:** ${pths.map(p => { const l = letterMap[p.hebrewLetterId]; const t = getTarotForPath(p.id); addRef(`Sentiero ${p.number}`, `/paths/${p.id}`); return `${p.number} (${l?.name} / ${t?.name})`; }).join(', ')}.`);
    }
    parts.push(`**Fonti nel dataset:** ${seph.texts.map(t => t.work).join('; ')}.`);
  }

  if (card) {
    addRef(`${card.roman} ${card.name}`, `/tarot/${card.id}`);
    const l = letterMap[card.hebrewLetterId];
    const p = paths.find(pp => pp.id === card.pathId);
    parts.push(`**${card.roman} — ${card.name}** (${card.nameIt}) è associato a ${l?.name} (${l?.hebrew}) e al sentiero ${card.pathId}.`);
    parts.push(`**Attribuzione:** ${card.attributionSymbol} ${card.attribution}.`);
    parts.push(`**Simbologia Thoth:** ${card.thothSymbolism}`);
    parts.push(`**Lettura thelemica:** ${card.thelemic}`);
    if (wantsDiff || /rws|rider/.test(q)) parts.push(`**Differenza con RWS:** ${card.riderWaiteDiff}`);
    if (p) { addRef(`Sentiero ${p.number}`, `/paths/${p.id}`); }
  }

  if (letter && !card) {
    addRef(letter.name, `/letters/${letter.id}`);
    parts.push(`**${letter.hebrew} ${letter.name}** (${letter.meaning}) — valore ${letter.value}${letter.finalValue ? `, finale ${letter.finalValue}` : ''}, categoria ${letter.category}.`);
    parts.push(`**Sepher Yetzirah:** ${letter.sepherYetzirah}`);
    parts.push(`**Attribuzione ermetica:** ${letter.hermeticAttribution}`);
    if (path) { const t = getTarotForPath(path.id); parts.push(`**Sentiero ${path.number}:** collega ${sephirahMap[path.connects[0]]?.name} e ${sephirahMap[path.connects[1]]?.name}; arcano ${t?.name}.`); addRef(`Sentiero ${path.number}`, `/paths/${path.id}`); if (t) addRef(t.name, `/tarot/${t.id}`); }
  }

  if (path && !seph && !card && !letter) {
    const l = letterMap[path.hebrewLetterId]; const t = getTarotForPath(path.id);
    addRef(`Sentiero ${path.number}`, `/paths/${path.id}`);
    parts.push(`**Sentiero ${path.number} (${l?.name} ${l?.hebrew})** collega ${sephirahMap[path.connects[0]]?.name} e ${sephirahMap[path.connects[1]]?.name}.`);
    parts.push(`**Attribuzione:** ${path.attributionSymbol} ${path.attribution} (${path.attributionType}).`);
    parts.push(`**Arcano:** ${t?.name} (${t?.nameIt}).`);
    parts.push(`**Golden Dawn:** ${path.goldenDawn}`);
    parts.push(`**Crowley:** ${path.crowley}`);
  }

  if (wantsThelema && !parts.length) {
    addRef('Crowley & Thelema', '/crowley-thelema');
    parts.push(`**Thelema** è il sistema religioso/filosofico associato ad Aleister Crowley. Il testo centrale è *Liber AL vel Legis* (The Book of the Law, 1904).`);
    parts.push(`Concetti chiave: Vera Volontà (True Will), "Do what thou wilt shall be the whole of the Law" (da leggere nel contesto thelemico, non come invito all'impulso), "Love is the law, love under will", Aeon di Horus, Nuit/Hadit/Ra-Hoor-Khuit.`);
    parts.push(`**Cautela:** si tratta di dottrina e tradizione religiosa/occultista; non va presentata come fatto scientifico. Le interpretazioni variano tra scuole thelemiche.`);
  }

  if (wantsSepher && !parts.length) {
    addRef('Sepher Yetzirah', '/sepher-yetzirah');
    parts.push(`**Sepher Yetzirah** ("Libro della Formazione") descrive la creazione tramite 32 vie: 10 Sephiroth e 22 lettere. Le lettere sono divise in 3 Madri (Aleph, Mem, Shin), 7 Doppie e 12 Semplici.`);
    parts.push(`Esistono recensioni diverse (breve, lunga, ecc.), quindi le attribuzioni vanno confrontate per fonte. Le mappature Golden Dawn/Thoth sono sviluppi ermetici successivi, non identici al testo in ogni dettaglio.`);
  }

  if (wantsGematria && !parts.length) {
    addRef('Gematria', '/gematria');
    parts.push(`La **Gematria** assegna valori numerici alle lettere ebraiche. Metodi comuni: Mispar Hechrechi (standard), Mispar Gadol (finali estese), Mispar Siduri (ordinale), Mispar Katan (ridotto).`);
    parts.push(`Usala come strumento di studio/comparazione simbolica. Una coincidenza numerica non dimostra automaticamente una relazione storica o metafisica.`);
  }

  if (!parts.length) {
    // fallback: search
    const results = searchAll(question).slice(0, 6);
    if (results.length) {
      parts.push(`Ho trovato questi elementi nel database locale per "${question}":`);
      for (const r of results) { addRef(r.label, r.route); parts.push(`- **${r.type}: ${r.label}** — ${r.sub} (${r.route})`); }
      parts.push(`Apri una scheda per il dettaglio completo, oppure chiedimi un confronto (es. "confronta The Aeon e Judgement", "spiega Tiphereth", "che cos'è il Sepher Yetzirah?").`);
    } else {
      parts.push(`Non ho trovato una corrispondenza diretta nel database locale per "${question}".`);
      parts.push(`Prova con: un nome di Sephirah (es. Tiphereth), un Arcano (The Fool, The Aeon), una lettera (Aleph, Shin), o temi come "Thelema", "Sepher Yetzirah", "gematria".`);
    }
  }

  parts.push(`\n---\n*Risposta generata localmente dal dataset di Liber Arbor. Verifica sempre sulle fonti primarie quando prendi decisioni di studio o interpretazione.*`);
  return { text: parts.join('\n\n'), refs };
}

export default function OraclePage() {
  const { settings } = useStore();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'oracle', text: 'Sono **ORACLE**, assistente di studio di Liber Arbor.\n\nLavoro in **modalità locale** sul database del progetto (Sephiroth, sentieri, lettere, Tarot, testi). Posso spiegare simboli, confrontare tradizioni e indicarti le schede pertinenti.\n\nNota: distinguo sempre tradizione, interpretazione e speculazione; non invento citazioni o fonti.' }
  ]);
  const [busy, setBusy] = useState(false);

  const ask = async (q?: string) => {
    const question = (q ?? input).trim();
    if (!question || busy) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', text: question }]);
    setBusy(true);

    // local mode (default / fallback)
    // If external provider is configured, we attempt it; otherwise local.
    if (settings.oracleProvider === 'openai-compatible' && settings.oracleEndpoint && settings.oracleApiKey) {
      try {
        const context = searchAll(question).slice(0, 5).map(r => `${r.type}: ${r.label} (${r.sub})`).join('\n');
        const resp = await fetch(settings.oracleEndpoint.replace(/\/$/, '') + '/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${settings.oracleApiKey}` },
          body: JSON.stringify({
            model: settings.oracleModel || 'gpt-4o-mini',
            messages: [
              { role: 'system', content: 'Sei ORACLE, assistente di studio esoterico. Rispondi in italiano. Distingui fonti storiche, tradizioni e interpretazioni. Non inventare citazioni. Sii rigoroso e chiaro. Contesto locale:\n' + context },
              { role: 'user', content: question }
            ],
            temperature: 0.4,
          })
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const text = data?.choices?.[0]?.message?.content || '(nessuna risposta)';
        setMessages(m => [...m, { role: 'oracle', text: text + '\n\n---\n*Risposta da provider esterno configurato. Verifica le fonti.*', refs: searchAll(question).slice(0, 4).map(r => ({ label: r.label, route: r.route })) }]);
        setBusy(false);
        return;
      } catch (err: any) {
        const local = localOracleAnswer(question);
        setMessages(m => [...m, { role: 'oracle', text: `*(Provider esterno non raggiungibile: ${err?.message || 'errore'}. Fallback locale.)*\n\n${local.text}`, refs: local.refs }]);
        setBusy(false);
        return;
      }
    }

    // simulate small delay for UX
    await new Promise(r => setTimeout(r, 250));
    const local = localOracleAnswer(question);
    setMessages(m => [...m, { role: 'oracle', text: local.text, refs: local.refs }]);
    setBusy(false);
  };

  const suggestions = [
    'Spiega Tiphereth',
    'Qual è la differenza tra The Aeon e Judgement?',
    'Che cosa sono le 32 vie del Sepher Yetzirah?',
    'Cosa significa Aleph nel sentiero 11?',
    'Che cos\'è la Thelema?',
    'Come funziona la Gematria?',
  ];

  return (
    <div className="fade-up" style={{ maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Assistente di studio</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>ORACLE</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900, lineHeight: 1.8 }}>
          Modalità attuale: <span style={{ color: 'var(--gold)' }}>{settings.oracleProvider === 'openai-compatible' && settings.oracleEndpoint ? 'provider esterno configurato (con fallback locale)' : 'locale (nessuna API richiesta)'}</span>.
          Oracle non inventa citazioni e distingue tradizione, storia e interpretazione.
        </p>
      </div>

      <div className="panel" style={{ padding: '1rem', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {suggestions.map(s => <button key={s} className="btn btn-ghost" onClick={() => ask(s)}>{s}</button>)}
        </div>
      </div>

      <div className="panel" style={{ padding: '1rem', minHeight: 420, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, padding: '0.25rem', maxHeight: 560 }}>
          {messages.map((m, i) => (
            <div key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%' }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 4, textAlign: m.role === 'user' ? 'right' : 'left' }}>
                {m.role === 'user' ? 'Tu' : 'Oracle'}
              </div>
              <div style={{ padding: '0.9rem 1rem', border: '1px solid var(--border)', background: m.role === 'user' ? 'rgba(198,164,92,0.08)' : 'rgba(0,0,0,0.18)', color: 'var(--parchment)', lineHeight: 1.8, fontSize: 14, whiteSpace: 'pre-wrap' }}>
                {m.text}
              </div>
              {m.refs && m.refs.length > 0 && (
                <div style={{ marginTop: 6, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {m.refs.map(r => <Link key={r.route} to={r.route} className="tag tag-gold">{r.label}</Link>)}
                </div>
              )}
            </div>
          ))}
          {busy && <div style={{ color: 'var(--text-muted)', fontSize: 13, fontStyle: 'italic' }}>Oracle sta consultando il database...</div>}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 14, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
          <input className="input" placeholder="Fai una domanda su Sephiroth, sentieri, Tarot, Thelema..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') ask(); }} />
          <button className="btn btn-primary" onClick={() => ask()} disabled={busy}>Chiedi</button>
        </div>
      </div>
    </div>
  );
}
