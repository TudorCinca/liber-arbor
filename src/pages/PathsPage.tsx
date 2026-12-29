import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { paths, letterMap, sephirahMap, getTarotForPath } from '../data';

export default function PathsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'madre' | 'doppia' | 'semplice'>('all');
  const selected = paths.find(p => String(p.id) === id) || paths[0];
  const list = useMemo(() => paths.filter(p => filter === 'all' || letterMap[p.hebrewLetterId]?.category === filter), [filter]);
  const l = letterMap[selected.hebrewLetterId];
  const t = getTarotForPath(selected.id);
  const from = sephirahMap[selected.connects[0]];
  const to = sephirahMap[selected.connects[1]];

  return (
    <div className="fade-up" style={{ maxWidth: 1500, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">I 22 canali dell'Albero</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>I 22 Sentieri</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 860 }}>
          Ogni sentiero collega due Sephiroth e corrisponde a una lettera ebraica e, nel profilo Golden Dawn / Thoth, a un Arcano Maggiore.
          Le attribuzioni sono mostrate come tradizioni documentate, non come verità assolute.
        </p>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
        {(['all','madre','doppia','semplice'] as const).map(f => (
          <button key={f} className={`btn ${filter===f?'btn-primary':'btn-ghost'}`} onClick={() => setFilter(f)}>
            {f === 'all' ? 'Tutti (22)' : f === 'madre' ? 'Madri (3)' : f === 'doppia' ? 'Doppie (7)' : 'Semplici (12)'}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '380px minmax(0,1fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '0.5rem', alignSelf: 'start', maxHeight: 780, overflowY: 'auto' }}>
          {list.map(p => {
            const ll = letterMap[p.hebrewLetterId]; const tt = getTarotForPath(p.id);
            const active = p.id === selected.id;
            return (
              <button key={p.id} onClick={() => navigate(`/paths/${p.id}`)}
                style={{ width: '100%', display: 'grid', gridTemplateColumns: '42px 34px 1fr auto', gap: 10, alignItems: 'center', padding: '0.7rem 0.6rem', background: active ? 'rgba(198,164,92,0.09)' : 'transparent', border: 'none', borderLeft: active ? '2px solid var(--gold)' : '2px solid transparent', cursor: 'pointer', textAlign: 'left', color: 'inherit' }}>
                <span style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 11 }}>{p.number}</span>
                <span style={{ fontFamily: 'Noto Serif Hebrew, serif', fontSize: 22, color: '#e7d8a8' }}>{ll?.hebrew}</span>
                <span>
                  <div style={{ fontSize: 12, color: 'var(--parchment)' }}>{ll?.name} · {tt?.name}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{p.attributionSymbol} {p.attribution}</div>
                </span>
                <span className="tag" style={{ fontSize: 9 }}>{ll?.category}</span>
              </button>
            );
          })}
        </div>

        <div className="panel" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', marginBottom: 10, flexWrap: 'wrap' }}>
            <div style={{ width: 84, height: 84, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 42, color: 'var(--gold-light)' }}>{l?.hebrew}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: 'var(--gold)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>Sentiero {selected.number} · {l?.category}</div>
              <h2 style={{ margin: '0.2rem 0', fontSize: 30, color: 'var(--parchment)' }}>{l?.name} <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>({l?.transliteration})</span></h2>
              <div style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: 'var(--text-muted)', fontStyle: 'italic' }}>{l?.meaning} · valore {l?.value}{l?.finalValue ? ` (finale ${l.finalValue})` : ''}</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '0.75rem 0 1rem' }}>
            <span className="tag tag-gold">{selected.attributionSymbol} {selected.attribution}</span>
            <span className="tag">{t?.roman} {t?.name}</span>
            <span className="tag">{from?.name} ↔ {to?.name}</span>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.9, color: '#d9d3c3', marginTop: 0 }}>{selected.meaning}</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16 }} className="detail-grid">
            <Block title="Connessione" >
              <p style={{ margin: 0, fontSize: 14, color: 'var(--parchment)' }}>
                <Link to={`/sephiroth/${selected.connects[0]}`}>{from?.name}</Link>
                <span style={{ color: 'var(--gold)', margin: '0 10px' }}>↔</span>
                <Link to={`/sephiroth/${selected.connects[1]}`}>{to?.name}</Link>
              </p>
            </Block>
            <Block title="Arcano maggiore (Thoth)">
              <Link to={`/tarot/${t?.id}`} style={{ fontSize: 14 }}>{t?.roman} — {t?.name}</Link>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{t?.nameIt}</div>
            </Block>
            <Block title="Attribuzione (profilo GD/Thoth)">{selected.attributionType}: {selected.attribution} {selected.attributionSymbol}</Block>
            <Block title="Intelligenza (tradizione dei 32 sentieri)">{selected.intelligence}</Block>
          </div>

          <hr className="gold-rule" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 16 }} className="detail-grid">
            <Block title="Sepher Yetzirah / tradizione lettera">{selected.sepherYetzirah}</Block>
            <Block title="Golden Dawn">{selected.goldenDawn}</Block>
            <Block title="Crowley / Thelema">{selected.crowley}</Block>
            <Block title="Nota lettera">{l?.notes}</Block>
          </div>

          <hr className="gold-rule" />
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link to={`/tarot/${t?.id}`} className="btn btn-primary">Apri arcano</Link>
            <Link to={`/letters/${l?.id}`} className="btn">Apri lettera</Link>
            <Link to="/tree" className="btn">Vedi sull'Albero</Link>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .two-col{ grid-template-columns: 1fr !important; } .detail-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.8 }}>{children}</div>
    </div>
  );
}
