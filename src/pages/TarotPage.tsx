import { Link, useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { tarotCards, letterMap, sephirahMap, pathMap } from '../data';
import { majorDeck } from '../data/tarotDeck';
import { useStore } from '../hooks/useStore';

export default function TarotPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleFavorite, isFavorite } = useStore();
  const selected = tarotCards.find(t => t.id === id) || tarotCards[0];
  const letter = letterMap[selected.hebrewLetterId];
  const path = pathMap[selected.pathId];
  const from = path ? sephirahMap[path.connects[0]] : null;
  const to = path ? sephirahMap[path.connects[1]] : null;
  const favRoute = `/tarot/${selected.id}`;
  const deckCard = majorDeck.find(c => c.id === `maj-${selected.id}`);

  return (
    <div className="fade-up" style={{ maxWidth: 1600, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Aleister Crowley & Frieda Harris</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Tarot of Thoth — 22 Arcani Maggiori</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900 }}>
          Nomenclatura originale del Thoth. Le differenze con il Rider-Waite-Smith sono indicate esplicitamente. Nessuna immagine protetta da copyright è inclusa: usa il riquadro come placeholder per illustrazioni originali o scansioni di tua proprietà.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 420px', gap: 18 }} className="tarot-layout">
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12 }}>
            {tarotCards.map(c => {
              const active = c.id === selected.id;
              return (
                <button key={c.id} onClick={() => navigate(`/tarot/${c.id}`)} className="card-hover"
                  style={{ padding: 0, border: active ? '1px solid var(--gold-light)' : '1px solid var(--border)', background: active ? 'rgba(198,164,92,0.08)' : 'rgba(0,0,0,0.18)', cursor: 'pointer', textAlign: 'left', color: 'inherit' }}>
                  <div style={{ aspectRatio: '2.4/4', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '14px 10px', background: 'linear-gradient(180deg, rgba(71,52,95,0.25), rgba(9,10,15,0.2) 40%, rgba(116,30,53,0.12))', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 6, border: '1px solid rgba(198,164,92,0.2)', pointerEvents: 'none' }} />
                    <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 14 }}>{c.roman}</div>
                    <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 34, color: '#e7d8a8', lineHeight: 1 }}>{letterMap[c.hebrewLetterId]?.hebrew}</div>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontFamily: 'Cinzel, serif', fontSize: 9, letterSpacing: '0.08em', color: 'var(--parchment)', lineHeight: 1.4, textTransform: 'uppercase' }}>{c.name}</div>
                      <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 4 }}>{c.attributionSymbol} {c.attribution}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel" style={{ padding: '1.25rem', alignSelf: 'start', position: 'sticky', top: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
            <div className="section-kicker" style={{ marginBottom: 6 }}>Arcano {selected.roman}</div>
            <button className="btn btn-ghost" onClick={() => toggleFavorite({ route: favRoute, label: selected.name, type: 'Tarot' })} style={{ padding: '0.3rem 0.5rem' }}>
              {isFavorite(favRoute) ? '★' : '☆'}
            </button>
          </div>
          <h2 style={{ margin: 0, fontSize: 28, color: 'var(--parchment)' }}>{selected.name}</h2>
          <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: 'var(--text-muted)', fontStyle: 'italic', marginBottom: 10 }}>{selected.nameIt}</div>

          <div style={{ border: '1px solid var(--border)', padding: 10, marginBottom: 14, background: 'linear-gradient(180deg, rgba(71,52,95,0.22), rgba(9,10,15,0.2) 45%, rgba(116,30,53,0.14))' }}>
            <div style={{ aspectRatio: '2.6/4.2', border: '1px solid rgba(198,164,92,0.28)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: deckCard?.imageUrl ? 0 : 20, position: 'relative', overflow: 'hidden' }}>
              {deckCard?.imageUrl ? (
                <img key={selected.id} src={deckCard.imageUrl} alt={`${selected.name} (Rider-Waite-Smith, pubblico dominio)`}
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.88) contrast(1.02) sepia(0.15)' }} />
              ) : (
                <>
                  <div style={{ position: 'absolute', top: 14, fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 18 }}>{selected.roman}</div>
                  <div style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 72, color: '#e7d8a8', lineHeight: 1 }}>{letter?.hebrew}</div>
                  <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--parchment)', letterSpacing: '0.12em', textAlign: 'center' }}>{selected.name.toUpperCase()}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{selected.attributionSymbol} {selected.attribution} · {letter?.name}</div>
                </>
              )}
            </div>
            <div style={{ marginTop: 8, fontSize: 10, color: '#8a8478', lineHeight: 1.6 }}>
              Immagine: Rider-Waite-Smith (Pamela Colman Smith, 1909) — pubblico dominio (US). Nomenclatura/interpretazione mostrata: Thoth.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {selected.keywords.map(k => <span key={k} className="tag tag-gold">{k}</span>)}
          </div>

          <Detail label="Sentiero / Connessione">
            {path && from && to ? (
              <span>Sentiero {path.number}: <Link to={`/sephiroth/${from.id}`}>{from.name}</Link> ↔ <Link to={`/sephiroth/${to.id}`}>{to.name}</Link></span>
            ) : '—'}
          </Detail>
          <Detail label="Lettera ebraica"><Link to={`/letters/${letter?.id}`}>{letter?.hebrew} {letter?.name}</Link> — {letter?.meaning} (valore {letter?.value})</Detail>
          <Detail label="Attribuzione">{selected.attributionSymbol} {selected.attribution}</Detail>
          <Detail label="Simbologia Thoth">{selected.thothSymbolism}</Detail>
          <Detail label="Lettura thelemica">{selected.thelemic}</Detail>
          <Detail label="Book of Thoth (nota)">{selected.bookOfThothNote}</Detail>
          <Detail label="Differenza con RWS">{selected.riderWaiteDiff}</Detail>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
            <Link to={`/paths/${selected.pathId}`} className="btn btn-primary">Sentiero {selected.pathId}</Link>
            <Link to={`/letters/${selected.hebrewLetterId}`} className="btn">Lettera</Link>
          </div>
        </div>
      </div>

      <style>{`@media (max-width: 1100px){ .tarot-layout{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 13, color: '#d2ccbe', lineHeight: 1.75 }}>{children}</div>
    </div>
  );
}
