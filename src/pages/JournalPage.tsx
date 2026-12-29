import { useMemo, useState } from 'react';
import { useStore } from '../hooks/useStore';
import { sephiroth, paths, tarotCards, letterMap } from '../data';
import type { JournalEntry } from '../types';

function empty(): JournalEntry {
  return { id: String(Date.now()) + Math.random().toString(36).slice(2), date: new Date().toISOString().slice(0, 10), title: '', body: '', tags: [], linkedType: '', linkedId: '', linkedLabel: '' };
}

const linkOptions = [
  { value: '', label: 'Nessun collegamento' },
  ...sephiroth.map(s => ({ value: `sephirah:${s.id}:${s.name}`, label: `Sephirah: ${s.name}` })),
  ...paths.slice(0, 22).map(p => ({ value: `path:${p.id}:Sentiero ${p.number} (${letterMap[p.hebrewLetterId]?.name})`, label: `Sentiero ${p.number}: ${letterMap[p.hebrewLetterId]?.name}` })),
  ...tarotCards.map(t => ({ value: `tarot:${t.id}:${t.name}`, label: `Tarot: ${t.roman} ${t.name}` })),
];

export default function JournalPage() {
  const { journal, saveJournal, deleteJournal } = useStore();
  const [draft, setDraft] = useState<JournalEntry>(empty());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [tagFilter, setTagFilter] = useState('');

  const filtered = useMemo(() => {
    const qq = q.toLowerCase().trim();
    return journal.filter(e => {
      if (tagFilter && !e.tags.includes(tagFilter)) return false;
      if (qq) {
        const hay = `${e.title} ${e.body} ${e.tags.join(' ')} ${e.linkedLabel}`.toLowerCase();
        if (!hay.includes(qq)) return false;
      }
      return true;
    });
  }, [journal, q, tagFilter]);

  const allTags = useMemo(() => Array.from(new Set(journal.flatMap(j => j.tags))).sort(), [journal]);

  const startEdit = (e: JournalEntry) => { setDraft({ ...e, tags: [...e.tags] }); setEditingId(e.id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const reset = () => { setDraft(empty()); setEditingId(null); };

  const save = () => {
    if (!draft.title.trim() && !draft.body.trim()) return;
    const tags = draft.tags.map(t => t.trim()).filter(Boolean);
    saveJournal({ ...draft, tags, date: draft.date || new Date().toISOString().slice(0, 10) });
    reset();
  };

  const setLink = (value: string) => {
    if (!value) { setDraft(d => ({ ...d, linkedType: '', linkedId: '', linkedLabel: '' })); return; }
    const [type, id, ...rest] = value.split(':');
    setDraft(d => ({ ...d, linkedType: type, linkedId: id, linkedLabel: rest.join(':') }));
  };

  const exportMarkdown = () => {
    const md = journal.map(e => {
      return `# ${e.title || 'Senza titolo'}\n\n- Data: ${e.date}\n- Tag: ${e.tags.join(', ') || '—'}\n- Collegamento: ${e.linkedLabel || '—'}\n\n${e.body}\n`;
    }).join('\n---\n\n');
    const blob = new Blob([`# LIBER ARBOR — Diario Magico\n\n${md}`], { type: 'text/markdown;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'liber-arbor-diario.md';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(journal, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'liber-arbor-diario.json'; a.click(); URL.revokeObjectURL(a.href);
  };

  return (
    <div className="fade-up" style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 18, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">The Magical Journal</div>
          <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Diario Magico</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 860, lineHeight: 1.8 }}>
            Note private di studio, simboli, domande e riflessioni. I dati restano nel tuo browser (localStorage).
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <button className="btn" onClick={exportMarkdown}>Esporta Markdown</button>
          <button className="btn" onClick={exportJson}>Esporta JSON</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">{editingId ? 'Modifica nota' : 'Nuova nota'}</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px', gap: 10, marginBottom: 10 }} className="filters-grid">
            <input className="input" placeholder="Titolo" value={draft.title} onChange={e => setDraft(d => ({ ...d, title: e.target.value }))} />
            <input className="input" type="date" value={draft.date} onChange={e => setDraft(d => ({ ...d, date: e.target.value }))} />
          </div>
          <textarea className="input" rows={10} placeholder="Scrivi qui la tua nota... osservazioni, simboli, domande, collegamenti." value={draft.body} onChange={e => setDraft(d => ({ ...d, body: e.target.value }))} style={{ resize: 'vertical', lineHeight: 1.7 }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 10 }} className="filters-grid">
            <input className="input" placeholder="Tag (separati da virgola)" value={draft.tags.join(', ')} onChange={e => setDraft(d => ({ ...d, tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean) }))} />
            <select className="input" value={draft.linkedType && draft.linkedId ? `${draft.linkedType}:${draft.linkedId}:${draft.linkedLabel}` : ''} onChange={e => setLink(e.target.value)}>
              {linkOptions.map(o => <option key={o.label} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" onClick={save}>{editingId ? 'Salva modifiche' : 'Salva nota'}</button>
            {editingId && <button className="btn" onClick={reset}>Annulla</button>}
          </div>
        </div>

        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Note salvate ({journal.length})</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 180px', gap: 10, marginBottom: 12 }} className="filters-grid">
            <input className="input" placeholder="Cerca nelle note..." value={q} onChange={e => setQ(e.target.value)} />
            <select className="input" value={tagFilter} onChange={e => setTagFilter(e.target.value)}>
              <option value="all">Tutti i tag</option>
              {allTags.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 620, overflowY: 'auto', paddingRight: 4 }}>
            {filtered.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Nessuna nota trovata.</p>}
            {filtered.map(e => (
              <div key={e.id} style={{ padding: '0.9rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--parchment)', fontSize: 15 }}>{e.title || 'Senza titolo'}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{new Date(e.date).toLocaleDateString('it-IT')}{e.linkedLabel ? ` · ${e.linkedLabel}` : ''}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost" style={{ padding: '0.3rem 0.5rem' }} onClick={() => startEdit(e)}>Modifica</button>
                    <button className="btn btn-ghost" style={{ padding: '0.3rem 0.5rem' }} onClick={() => { if (confirm('Eliminare questa nota?')) deleteJournal(e.id); }}>Elimina</button>
                  </div>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: '8px 0 0', whiteSpace: 'pre-wrap' }}>
                  {e.body.slice(0, 280)}{e.body.length > 280 ? '…' : ''}
                </p>
                {e.tags.length > 0 && <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>{e.tags.map(t => <span key={t} className="tag">{t}</span>)}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .two-col,.filters-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
