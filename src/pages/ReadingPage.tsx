import { useMemo, useState } from 'react';
import { Sparkles, RotateCcw, Save, ChevronDown } from 'lucide-react';
import { drawSelfWorkReading, selfWorkSpread, type DrawnCard } from '../data/tarotDeck';
import { useStore } from '../hooks/useStore';

function CardFace({ drawn, revealed, onReveal, size = 'normal' }: { drawn: DrawnCard; revealed: boolean; onReveal: () => void; size?: 'normal' | 'big' }) {
  const [imgOk, setImgOk] = useState(true);
  const h = size === 'big' ? 360 : 240;
  const w = size === 'big' ? 220 : 150;
  return (
    <button onClick={onReveal} className="card-hover" aria-label={`Rivela ${drawn.position.title}`}
      style={{ width: w, minWidth: w, height: h, padding: 0, border: '1px solid ' + (revealed ? 'rgba(231,203,131,0.7)' : 'rgba(198,164,92,0.35)'), background: 'transparent', cursor: 'pointer', position: 'relative', perspective: 1000 }}>
      <div style={{ position: 'absolute', inset: 0, transition: 'transform 500ms ease', transformStyle: 'preserve-3d', transform: revealed ? 'rotateY(180deg)' : 'rotateY(0deg)' }}>
        {/* back */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', background: 'linear-gradient(160deg,#1a1430,#0d1220 50%,#2a1830)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 8, border: '1px solid rgba(198,164,92,0.35)' }} />
          <div style={{ position: 'absolute', inset: 18, border: '1px solid rgba(198,164,92,0.15)', transform: 'rotate(45deg)' }} />
          <div style={{ width: 56, height: 56, border: '1px solid rgba(231,203,131,0.6)', transform: 'rotate(45deg)', display: 'grid', placeItems: 'center' }}>
            <span style={{ transform: 'rotate(-45deg)', color: '#E7CB83', fontFamily: 'Cinzel, serif', fontSize: 22 }}>A</span>
          </div>
          <div style={{ position: 'absolute', bottom: 16, fontSize: 8, letterSpacing: '0.25em', color: '#A7A9B2', fontFamily: 'Cinzel, serif' }}>LIBER ARBOR</div>
        </div>
        {/* front */}
        <div style={{ position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', background: '#0f1526', overflow: 'hidden' }}>
          {revealed && drawn.card.imageUrl && imgOk ? (
            <img src={drawn.card.imageUrl} alt={drawn.card.name} onError={() => setImgOk(false)}
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: drawn.reversed ? 'saturate(0.7) hue-rotate(15deg)' : 'none', transform: drawn.reversed ? 'rotate(180deg)' : 'none' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', background: 'linear-gradient(180deg, rgba(71,52,95,0.3), rgba(9,10,15,0.2) 45%, rgba(116,30,53,0.18))', transform: drawn.reversed ? 'rotate(180deg)' : 'none' }}>
              <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11 }}>{drawn.card.arcana === 'major' ? `MAJOR ${drawn.card.number}` : drawn.card.suit?.toUpperCase()}</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 28, color: '#e7d8a8', marginBottom: 8 }}>{drawn.card.arcana === 'major' ? '☉' : '✦'}</div>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: 10, color: 'var(--parchment)', lineHeight: 1.4, textTransform: 'uppercase' }}>{drawn.card.name}</div>
                <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 6 }}>{drawn.card.nameIt}</div>
              </div>
              <div style={{ fontSize: 8, color: 'var(--text-muted)' }}>{drawn.card.keywords.slice(0,2).join(' · ')}</div>
            </div>
          )}
          {drawn.reversed && <div style={{ position: 'absolute', top: 8, right: 8, fontSize: 9, padding: '2px 6px', background: 'rgba(116,30,53,0.8)', color: '#f0caca', border: '1px solid rgba(212,138,154,0.5)' }}>ROVESC.</div>}
        </div>
      </div>
    </button>
  );
}

export default function ReadingPage() {
  const { saveJournal } = useStore();
  const [cards, setCards] = useState<DrawnCard[] | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const doDraw = async () => {
    setIsShuffling(true);
    setSelected(null);
    setRevealed({});
    await new Promise(r => setTimeout(r, 900));
    setCards(drawSelfWorkReading());
    setIsShuffling(false);
  };

  const revealAll = () => {
    if (!cards) return;
    const all: Record<string, boolean> = {};
    cards.forEach(c => { all[c.position.id] = true; });
    setRevealed(all);
  };

  const selectedDrawn = useMemo(() => cards?.find(c => c.position.id === selected) || null, [cards, selected]);

  const saveReading = () => {
    if (!cards) return;
    const body = cards.map((c, i) => {
      const rev = c.reversed ? ' (rovesciata)' : '';
      return `${i + 1}. ${c.position.title} — ${c.card.name} / ${c.card.nameIt}${rev}\n   Domanda posizione: ${c.position.prompt}\n   Domanda carta: ${c.card.selfQuestion}\n   Parole chiave: ${c.card.keywords.join(', ')}`;
    }).join('\n\n');
    saveJournal({
      id: String(Date.now()),
      date: new Date().toISOString().slice(0, 10),
      title: 'Lettura Studio di Sé (12 carte)',
      body: `Spread: L'Albero del Sé (3 Arcani Maggiori + 9 Arcani Minori)\n\n${body}\n\n---\nRiflessione personale:\n`,
      tags: ['tarot', 'lettura', 'studio-di-sé'],
      linkedType: 'tool',
      linkedId: 'reading',
      linkedLabel: 'Lettura 12 carte',
    });
    alert('Lettura salvata nel Diario Magico.');
  };

  const majors = cards?.filter(c => c.position.kind === 'major') || [];
  const minors = cards?.filter(c => c.position.kind === 'minor') || [];

  return (
    <div className="fade-up" style={{ maxWidth: 1600, margin: '0 auto' }}>
      <div style={{ marginBottom: 18, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">Strumento di studio interiore</div>
          <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Lettura — L'Albero del Sé</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 8, maxWidth: 920, lineHeight: 1.8 }}>
            Pescata di <strong style={{ color: 'var(--parchment)' }}>12 carte</strong> da un mazzo completo di 78: <strong style={{ color: 'var(--gold)' }}>3 Arcani Maggiori</strong> (assi profondi) + <strong style={{ color: 'var(--gold)' }}>9 Arcani Minori</strong> (aree concrete). 
            Progettata per studio di sé, journaling e lavoro personale. Non è divinazione predittiva: è uno specchio simbolico.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={doDraw} disabled={isShuffling}>
            <Sparkles size={14} /> {isShuffling ? 'Mescolando...' : (cards ? 'Nuova pescata' : 'Pesca 12 carte')}
          </button>
          {cards && <button className="btn" onClick={revealAll}>Rivela tutte</button>}
          {cards && <button className="btn" onClick={saveReading}><Save size={14} /> Salva nel diario</button>}
        </div>
      </div>

      {!cards && !isShuffling && (
        <div className="panel" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 52, color: 'var(--gold)', marginBottom: 10 }}>☉</div>
          <h2 style={{ margin: '0 0 8px', color: 'var(--parchment)' }}>Pronto per la lettura</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 700, margin: '0 auto 18px', lineHeight: 1.8 }}>
            Respira, formula una domanda sul tuo percorso personale (es. "Cosa devo vedere di me in questo periodo?"). Poi pesca le carte.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 10, maxWidth: 900, margin: '0 auto', textAlign: 'left' }} className="pos-grid">
            {selfWorkSpread.map(p => (
              <div key={p.id} style={{ padding: '0.7rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
                <div style={{ fontSize: 9, color: 'var(--gold)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{p.area} · {p.kind === 'major' ? 'Arcano Maggiore' : 'Arcano Minore'}</div>
                <div style={{ fontSize: 12, color: 'var(--parchment)', marginTop: 4 }}>{p.title}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {isShuffling && (
        <div className="panel" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: 42, color: 'var(--gold)', marginBottom: 14, animation: 'pulse 0.9s infinite' }}>✦</div>
          <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--parchment)', letterSpacing: '0.15em' }}>MESCOLANDO IL MAZZO...</div>
          <style>{`@keyframes pulse{0%,100%{opacity:.3;transform:scale(.95)}50%{opacity:1;transform:scale(1.05)}}`}</style>
        </div>
      )}

      {cards && !isShuffling && (
        <>
          <div className="panel" style={{ padding: '1.25rem', marginBottom: 18 }}>
            <div className="section-kicker">I tre assi (Arcani Maggiori)</div>
            <div style={{ display: 'flex', gap: 18, overflowX: 'auto', paddingBottom: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              {majors.map(d => (
                <div key={d.position.id} style={{ textAlign: 'center', width: 170 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 6 }}>{d.position.title}</div>
                  <CardFace drawn={d} revealed={!!revealed[d.position.id]} onReveal={() => { setRevealed(r => ({ ...r, [d.position.id]: true })); setSelected(d.position.id); }} />
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5, minHeight: 30 }}>{d.position.prompt}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="panel" style={{ padding: '1.25rem', marginBottom: 18 }}>
            <div className="section-kicker">Le 9 aree concrete (Arcani Minori)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
              {minors.map(d => (
                <div key={d.position.id} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 9, color: '#c4b0dd', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{d.position.area}</div>
                  <div style={{ fontSize: 11, color: 'var(--parchment)', marginBottom: 6, minHeight: 32 }}>{d.position.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <CardFace drawn={d} revealed={!!revealed[d.position.id]} onReveal={() => { setRevealed(r => ({ ...r, [d.position.id]: true })); setSelected(d.position.id); }} />
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.5, minHeight: 30 }}>{d.position.prompt}</div>
                </div>
              ))}
            </div>
          </div>

          {selectedDrawn && revealed[selectedDrawn.position.id] && (
            <div className="panel" style={{ padding: '1.25rem', marginBottom: 18, borderColor: 'rgba(231,203,131,0.5)' }}>
              <div className="section-kicker">Lettura carta selezionata</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: 18 }} className="detail-grid">
                <div>
                  <h2 style={{ margin: '0 0 4px', color: 'var(--parchment)', fontSize: 28 }}>{selectedDrawn.card.name}</h2>
                  <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: 'var(--text-muted)', fontStyle: 'italic' }}>{selectedDrawn.card.nameIt}{selectedDrawn.reversed ? ' — rovesciata' : ''}</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '12px 0' }}>
                    <span className="tag tag-gold">{selectedDrawn.position.title}</span>
                    <span className="tag">{selectedDrawn.card.arcana === 'major' ? 'Arcano Maggiore' : 'Arcano Minore'}</span>
                    {selectedDrawn.card.suit && <span className="tag">{selectedDrawn.card.suit}</span>}
                  </div>
                  <p style={{ color: '#d9d3c3', lineHeight: 1.8 }}><strong style={{ color: 'var(--gold)' }}>Domanda posizione:</strong> {selectedDrawn.position.prompt}</p>
                  <p style={{ color: '#d9d3c3', lineHeight: 1.8 }}><strong style={{ color: 'var(--gold)' }}>Domanda per il lavoro su di sé:</strong> {selectedDrawn.card.selfQuestion}</p>
                  {selectedDrawn.reversed && <p style={{ color: '#d48a9a', lineHeight: 1.8 }}><strong>Lettura rovesciata:</strong> l'energia della carta può essere bloccata, interiorizzata, eccessiva o da integrare con più consapevolezza.</p>}
                </div>
                <div>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>Prompt di journaling</div>
                  <div style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.15)', color: 'var(--text-muted)', lineHeight: 1.9, fontSize: 14 }}>
                    <p style={{ marginTop: 0 }}>1. Cosa mi fa sentire questa carta, senza censura?</p>
                    <p>2. Dove vedo questo tema nella mia vita reale, oggi?</p>
                    <p>3. Quale piccola azione concreta posso fare nelle prossime 24 ore?</p>
                    <p style={{ marginBottom: 0 }}>4. Cosa sto imparando di me attraverso questa posizione ("{selectedDrawn.position.title}")?</p>
                  </div>
                  <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>
                    Parole chiave: {selectedDrawn.card.keywords.join(', ')}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="panel" style={{ padding: '1rem 1.25rem' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.7 }}>
                <strong style={{ color: 'var(--parchment)' }}>Nota:</strong> le immagini delle carte (quando disponibili) sono dal mazzo Rider-Waite-Smith (Pamela Colman Smith, 1909), pubblico dominio; i nomi Thoth restano usati nel modulo studio per coerenza col progetto. Uso simbolico/riflessivo, non predittivo.
              </p>
              <button className="btn" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ChevronDown size={14} style={{ transform: 'rotate(180deg)' }} /> Torna su</button>
            </div>
          </div>
        </>
      )}

      <style>{`@media (max-width: 900px){ .pos-grid,.detail-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
