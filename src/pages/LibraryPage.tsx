import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { books, traditions } from '../data';

export default function LibraryPage() {
  const [params] = useSearchParams();
  const [q, setQ] = useState('');
  const [trad, setTrad] = useState('all');
  const [personal, setPersonal] = useState<{ id: string; title: string; author: string; note: string }[]>(() => {
    try { return JSON.parse(localStorage.getItem('la_library_personal') || '[]'); } catch { return []; }
  });
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newNote, setNewNote] = useState('');

  const focus = params.get('book');
  const filtered = useMemo(() => {
    const qq = q.toLowerCase().trim();
    return books.filter(b => {
      if (trad !== 'all' && b.tradition !== trad) return false;
      if (qq) {
        const hay = `${b.title} ${b.author} ${b.description} ${b.topics.join(' ')}`.toLowerCase();
        if (!hay.includes(qq)) return false;
      }
      return true;
    });
  }, [q, trad]);

  const addPersonal = () => {
    if (!newTitle.trim()) return;
    const item = { id: String(Date.now()), title: newTitle.trim(), author: newAuthor.trim(), note: newNote.trim() };
    const next = [item, ...personal];
    setPersonal(next);
    localStorage.setItem('la_library_personal', JSON.stringify(next));
    setNewTitle(''); setNewAuthor(''); setNewNote('');
  };
  const removePersonal = (id: string) => {
    const next = personal.filter(p => p.id !== id); setPersonal(next); localStorage.setItem('la_library_personal', JSON.stringify(next));
  };

  return (
    <div className="fade-up" style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Fonti e testi</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Biblioteca Digitale</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900, lineHeight: 1.8 }}>
          Catalogo di riferimento per lo studio. I link esterni sono indicati quando disponibili; non vengono distribuiti automaticamente testi protetti da copyright.
        </p>
      </div>

      <div className="panel" style={{ padding: '1rem', marginBottom: 18 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px', gap: 10 }} className="filters-grid">
          <input className="input" placeholder="Cerca titolo, autore, tema..." value={q} onChange={e => setQ(e.target.value)} />
          <select className="input" value={trad} onChange={e => setTrad(e.target.value)}>
            <option value="all">Tutte le tradizioni</option>
            {traditions.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {filtered.map(b => {
          const t = traditions.find(x => x.id === b.tradition);
          const isFocus = focus === b.id;
          return (
            <div key={b.id} className="panel card-hover" style={{ padding: '1.1rem', borderColor: isFocus ? 'var(--gold-light)' : undefined }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                <span className="tag" style={{ color: t?.color, borderColor: `${t?.color}55` }}>{t?.short}</span>
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{b.year}</span>
              </div>
              <h3 style={{ margin: '10px 0 4px', fontSize: 18, color: 'var(--parchment)' }}>{b.title}</h3>
              <div style={{ fontSize: 12, color: 'var(--gold)', marginBottom: 8 }}>{b.author}</div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{b.description}</p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 10 }}>
                {b.topics.map(tp => <span key={tp} className="tag">{tp}</span>)}
              </div>
              {b.links.length > 0 && (
                <div style={{ marginTop: 10, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {b.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noreferrer" style={{ fontSize: 12 }}>{l.label} ↗</a>)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="panel" style={{ padding: '1.25rem', marginTop: 20 }}>
        <div className="section-kicker">Risorse personali / annotazioni</div>
        <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 0, lineHeight: 1.7 }}>
          Aggiungi riferimenti ai tuoi PDF o testi personali (metadati locali). I file non vengono caricati su server: l'annotazione resta nel tuo browser.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }} className="filters-grid">
          <input className="input" placeholder="Titolo / nome file" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
          <input className="input" placeholder="Autore (opzionale)" value={newAuthor} onChange={e => setNewAuthor(e.target.value)} />
        </div>
        <textarea className="input" placeholder="Note / collocazione / perché è rilevante..." value={newNote} onChange={e => setNewNote(e.target.value)} rows={3} style={{ resize: 'vertical' }} />
        <div style={{ marginTop: 10 }}><button className="btn btn-primary" onClick={addPersonal}>Aggiungi risorsa</button></div>
        {personal.length > 0 && (
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {personal.map(p => (
              <div key={p.id} style={{ padding: '0.85rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.1)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                  <div>
                    <div style={{ color: 'var(--parchment)', fontSize: 14 }}>{p.title}</div>
                    {p.author && <div style={{ color: 'var(--gold)', fontSize: 12 }}>{p.author}</div>}
                  </div>
                  <button className="btn btn-ghost" onClick={() => removePersonal(p.id)}>Rimuovi</button>
                </div>
                {p.note && <div style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 6, lineHeight: 1.7 }}>{p.note}</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`@media (max-width: 800px){ .filters-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
