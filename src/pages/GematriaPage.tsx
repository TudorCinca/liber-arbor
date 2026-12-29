import { useMemo, useState } from 'react';
import { hebrewLetters, sephiroth, paths, tarotCards } from '../data';
import { useStore } from '../hooks/useStore';

type Mode = 'hechrechi' | 'gadol' | 'siduri' | 'katan';

const letterByChar = new Map<string, typeof hebrewLetters[number]>();
for (const l of hebrewLetters) {
  letterByChar.set(l.hebrew, l);
  // finals
  const finals: Record<string, string> = { 'ך': 'kaph', 'ם': 'mem', 'ן': 'nun', 'ף': 'peh', 'ץ': 'tzaddi' };
  for (const [ch, id] of Object.entries(finals)) {
    if (l.id === id) letterByChar.set(ch, l);
  }
}
const ordinal: Record<string, number> = {};
hebrewLetters.forEach((l, i) => { ordinal[l.id] = i + 1; });
const finalsCharToId: Record<string, string> = { 'ך': 'kaph', 'ם': 'mem', 'ן': 'nun', 'ף': 'peh', 'ץ': 'tzaddi' };

function calcValue(ch: string, mode: Mode): { letter?: typeof hebrewLetters[number]; value: number; isFinal: boolean } | null {
  const isFinal = ch in finalsCharToId;
  const baseChar = ch;
  const letter = letterByChar.get(baseChar);
  if (!letter) return null;
  if (mode === 'hechrechi') return { letter, value: letter.value, isFinal };
  if (mode === 'gadol') return { letter, value: isFinal && letter.finalValue ? letter.finalValue : letter.value, isFinal };
  if (mode === 'siduri') return { letter, value: ordinal[letter.id] || 0, isFinal };
  if (mode === 'katan') {
    const base = letter.value;
    const reduced = ((base - 1) % 9) + 1; // digital root 1-9
    return { letter, value: reduced, isFinal };
  }
  return null;
}

function analyze(text: string, mode: Mode) {
  const chars = Array.from(text);
  const items: { ch: string; letter?: typeof hebrewLetters[number]; value: number; isFinal: boolean }[] = [];
  for (const ch of chars) {
    if (/\s/.test(ch)) continue;
    const r = calcValue(ch, mode);
    if (r) items.push({ ch, ...r });
    else items.push({ ch, value: 0, isFinal: false });
  }
  const total = items.reduce((a, b) => a + b.value, 0);
  return { items, total };
}

function buildLocalIndex() {
  const entries: { label: string; hebrew?: string; value: number; route: string }[] = [];
  for (const s of sephiroth) entries.push({ label: `Sephirah: ${s.name}`, hebrew: s.hebrew, value: 0, route: `/sephiroth/${s.id}` });
  for (const l of hebrewLetters) entries.push({ label: `Lettera: ${l.name}`, hebrew: l.hebrew, value: l.value, route: `/letters/${l.id}` });
  return entries;
}
const localIndex = buildLocalIndex();

export default function GematriaPage() {
  const { gematriaHistory, addGematriaHistory } = useStore();
  const [text, setText] = useState('אמת');
  const [mode, setMode] = useState<Mode>('hechrechi');
  const result = useMemo(() => analyze(text, mode), [text, mode]);

  const sameValue = useMemo(() => {
    if (!result.total) return [];
    // compute values of known Hebrew names
    const found: { label: string; hebrew: string; value: number; route: string }[] = [];
    for (const s of sephiroth) {
      const v = analyze(s.hebrew, mode).total;
      if (v === result.total) found.push({ label: `Sephirah: ${s.name}`, hebrew: s.hebrew, value: v, route: `/sephiroth/${s.id}` });
    }
    for (const l of hebrewLetters) {
      const v = analyze(l.hebrew, mode).total;
      if (v === result.total) found.push({ label: `Lettera: ${l.name}`, hebrew: l.hebrew, value: v, route: `/letters/${l.id}` });
    }
    // also check a few common words
    const words: { label: string; hebrew: string }[] = [
      { label: 'Chai (vita)', hebrew: 'חי' },
      { label: 'Ahavah (amore)', hebrew: 'אהבה' },
      { label: 'Or (luce)', hebrew: 'אור' },
      { label: 'Shalom (pace)', hebrew: 'שלום' },
      { label: 'Emet (verità)', hebrew: 'אמת' },
      { label: 'YHWH (Tetragramma)', hebrew: 'יהוה' },
      { label: 'Elohim', hebrew: 'אלהים' },
    ];
    for (const w of words) {
      const v = analyze(w.hebrew, mode).total;
      if (v === result.total) found.push({ label: w.label, hebrew: w.hebrew, value: v, route: '/gematria' });
    }
    // dedupe by label+hebrew
    const seen = new Set<string>();
    return found.filter(f => { const k = f.label+f.hebrew; if (seen.has(k)) return false; seen.add(k); return true; });
  }, [result.total, mode]);

  const saveToHistory = () => {
    if (!text.trim()) return;
    addGematriaHistory({ text: text.trim(), value: result.total, mode });
  };

  return (
    <div className="fade-up" style={{ maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Numerologia ebraica</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Gematria</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900, lineHeight: 1.8 }}>
          Calcolo numerico delle lettere ebraiche. I risultati sono strumenti di studio/contemplazione: una coincidenza numerica non dimostra una relazione storica o causale.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.2fr) minmax(0,0.8fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '1.25rem' }}>
          <label style={{ display: 'block', fontSize: 11, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>Testo ebraico / input</label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input className="input font-hebrew" style={{ fontSize: 28, padding: '0.9rem 1rem', direction: 'rtl' }} value={text} onChange={e => setText(e.target.value)} placeholder="הקלד עברית..." />
            <button className="btn btn-primary" onClick={saveToHistory}>Salva</button>
          </div>
          <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
            Suggerimento: prova <button className="btn btn-ghost" style={{ padding: '0 4px' }} onClick={() => setText('אמת')}>אמת</button>
            <button className="btn btn-ghost" style={{ padding: '0 4px' }} onClick={() => setText('חי')}>חי</button>
            <button className="btn btn-ghost" style={{ padding: '0 4px' }} onClick={() => setText('אהבה')}>אהבה</button>
            <button className="btn btn-ghost" style={{ padding: '0 4px' }} onClick={() => setText('שלום')}>שלום</button>
          </div>

          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>Metodo</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {([
                ['hechrechi', 'Mispar Hechrechi (standard)'],
                ['gadol', 'Mispar Gadol (finali estese)'],
                ['siduri', 'Mispar Siduri (ordinale 1-22)'],
                ['katan', 'Mispar Katan (ridotto)'],
              ] as [Mode, string][]).map(([m, label]) => (
                <button key={m} className={`btn ${mode === m ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setMode(m)}>{label}</button>
              ))}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 10, lineHeight: 1.7 }}>
              {mode === 'hechrechi' && 'Standard: valori classici (Aleph=1 … Tav=400). Le forme finali usano il valore della lettera base.'}
              {mode === 'gadol' && 'Gadol: le forme finali assumono valori estesi (ך=500, ם=600, ן=700, ף=800, ץ=900).'}
              {mode === 'siduri' && 'Siduri (ordinale): posizione alfabetica 1–22.'}
              {mode === 'katan' && 'Katan (piccolo): riduzione digitale del valore standard (1–9).'}
            </p>
          </div>

          <hr className="gold-rule" />
          <div className="section-kicker">Scomposizione</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
            {result.items.length === 0 && <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>Inserisci lettere ebraiche per vedere la scomposizione.</span>}
            {result.items.map((it, i) => (
              <div key={i} style={{ width: 72, padding: '0.7rem 0.4rem', border: '1px solid var(--border)', textAlign: 'center', background: 'rgba(0,0,0,0.12)' }}>
                <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 30, color: '#e7d8a8' }}>{it.ch}</div>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 16, color: 'var(--gold)', marginTop: 4 }}>{it.value || '—'}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4, minHeight: 12 }}>{it.letter?.name || (it.value ? '' : 'n/d')}</div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, padding: '1rem', border: '1px solid var(--border-strong)', background: 'rgba(198,164,92,0.05)' }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.14em' }}>Totale</div>
            <div style={{ fontFamily: 'Cinzel, serif', fontSize: 42, color: 'var(--gold-light)', lineHeight: 1 }}>{result.total}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>({mode})</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="panel" style={{ padding: '1.25rem' }}>
            <div className="section-kicker">Stesso valore nel database locale</div>
            {sameValue.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>Nessuna corrispondenza trovata tra nomi/lettere del database per questo valore e metodo.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {sameValue.map((m, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '0.6rem 0', borderBottom: '1px solid rgba(198,164,92,0.08)' }}>
                    <div>
                      <div style={{ fontSize: 13, color: 'var(--parchment)' }}>{m.label}</div>
                      <div className="font-hebrew" style={{ fontSize: 16, color: '#d8ccb0' }}>{m.hebrew}</div>
                    </div>
                    <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)' }}>{m.value}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="panel" style={{ padding: '1.25rem' }}>
            <div className="section-kicker">Cronologia</div>
            {gematriaHistory.length === 0 ? (
              <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>Nessun calcolo salvato.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {gematriaHistory.slice(0, 10).map((h, i) => (
                  <button key={i} onClick={() => { setText(h.text); setMode(h.mode as Mode); }}
                    style={{ display: 'flex', justifyContent: 'space-between', gap: 10, padding: '0.5rem 0', border: 'none', borderBottom: '1px solid rgba(198,164,92,0.08)', background: 'transparent', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}>
                    <span><span className="font-hebrew" style={{ color: 'var(--parchment)' }}>{h.text}</span> <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>({h.mode})</span></span>
                    <span style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>{h.value}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .two-col{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
