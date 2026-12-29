import { useMemo, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, Maximize2, Eye, EyeOff } from 'lucide-react';
import TreeOfLife from '../components/TreeOfLife';
import { sephiroth, paths, sephirahMap, letterMap, getTarotForPath, getPathsForSephirah, daathNote, pillars } from '../data';
import { useStore } from '../hooks/useStore';

export default function TreePage() {
  const { settings, updateSettings } = useStore();
  const [selectedSephirah, setSelectedSephirah] = useState<string | null>('tiphereth');
  const [selectedPath, setSelectedPath] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState<{ x: number; y: number; px: number; py: number } | null>(null);
  const [filter, setFilter] = useState<'all' | 'madre' | 'doppia' | 'semplice'>('all');
  const [full, setFull] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const s = selectedSephirah ? sephirahMap[selectedSephirah] : null;
  const p = selectedPath ? paths.find(x => x.id === selectedPath) : null;
  const pLetter = p ? letterMap[p.hebrewLetterId] : null;
  const pTarot = p ? getTarotForPath(p.id) : null;
  const sPaths = s ? getPathsForSephirah(s.id) : [];

  const highlightPathIds = useMemo(() => {
    if (filter === 'all') return undefined;
    return paths.filter(pp => letterMap[pp.hebrewLetterId]?.category === filter).map(pp => pp.id);
  }, [filter]);

  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom(z => Math.min(2.2, Math.max(0.5, z + (e.deltaY < 0 ? 0.08 : -0.08))));
  };
  const onPointerDown = (e: React.PointerEvent) => { setDrag({ x: pan.x, y: pan.y, px: e.clientX, py: e.clientY }); (e.target as HTMLElement).setPointerCapture?.(e.pointerId); };
  const onPointerMove = (e: React.PointerEvent) => { if (drag) setPan({ x: drag.x + (e.clientX - drag.px), y: drag.y + (e.clientY - drag.py) }); };
  const onPointerUp = () => setDrag(null);

  return (
    <div className="fade-up" style={{ maxWidth: 1700, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start', marginBottom: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">Il centro del sistema</div>
          <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Albero della Vita</h1>
          <p style={{ color: 'var(--text-muted)', margin: '6px 0 0', maxWidth: 760 }}>
            Clicca una Sephirah o un sentiero per aprire le corrispondenze. Usa zoom e trascinamento per esplorare la mappa.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button className="btn" onClick={() => setZoom(z => Math.min(2.2, z + 0.15))}><ZoomIn size={14} /> Zoom</button>
          <button className="btn" onClick={() => setZoom(z => Math.max(0.5, z - 0.15))}><ZoomOut size={14} /></button>
          <button className="btn" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>Reset</button>
          <button className="btn" onClick={() => updateSettings({ showDaath: !settings.showDaath })}>
            {settings.showDaath ? <EyeOff size={14} /> : <Eye size={14} />} Da'at
          </button>
          <button className="btn" onClick={() => setFull(f => !f)}><Maximize2 size={14} /> {full ? 'Esci' : 'Focus'}</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: full ? '1fr' : 'minmax(0, 1.5fr) minmax(320px, 0.8fr)', gap: 18, alignItems: 'stretch' }}>
        <div className="panel" style={{ padding: '0.75rem', minHeight: full ? '75vh' : 720, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: 8, padding: '0.25rem 0.25rem 0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginRight: 8 }}>Evidenzia sentieri:</span>
            {(['all','madre','doppia','semplice'] as const).map(f => (
              <button key={f} className={`btn ${filter===f ? 'btn-primary' : 'btn-ghost'}`} style={{ padding: '0.35rem 0.7rem' }} onClick={() => setFilter(f)}>
                {f === 'all' ? 'Tutti' : f === 'madre' ? 'Madri (3)' : f === 'doppia' ? 'Doppie (7)' : 'Semplici (12)'}
              </button>
            ))}
          </div>
          <div ref={containerRef}
            style={{ flex: 1, overflow: 'hidden', cursor: drag ? 'grabbing' : 'grab', position: 'relative', border: '1px solid rgba(198,164,92,0.1)', background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(71,52,95,0.18), transparent 75%)' }}
            onWheel={onWheel} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerLeave={onPointerUp}>
            <div style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: 'center center', width: '100%', height: '100%', transition: drag ? 'none' : 'transform 120ms ease-out' }}>
              <TreeOfLife
                selectedSephirahId={selectedSephirah}
                selectedPathId={selectedPath}
                showDaath={settings.showDaath}
                highlightPathIds={highlightPathIds}
                onSelectSephirah={(id) => { setSelectedSephirah(id); setSelectedPath(null); }}
                onSelectPath={(id) => { setSelectedPath(id); setSelectedSephirah(null); }}
              />
            </div>
            <div style={{ position: 'absolute', bottom: 10, right: 12, fontSize: 10, color: 'var(--text-muted)' }}>
              zoom {Math.round(zoom * 100)}% · trascina per muovere
            </div>
          </div>
        </div>

        {!full && (
          <div className="panel" style={{ padding: '1.25rem', overflowY: 'auto', maxHeight: 820 }}>
            {s && (
              <div className="fade-up" key={s.id}>
                <div className="section-kicker">Sephirah</div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ width: 64, height: 64, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 30, color: 'var(--gold-light)', flexShrink: 0 }}>{s.hebrew}</div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 26, color: 'var(--parchment)' }}>{s.name}</h2>
                    <div style={{ color: 'var(--text-muted)', fontFamily: 'EB Garamond, serif', fontSize: 17, fontStyle: 'italic' }}>{s.meaning} · {s.transliteration}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                  <span className="tag tag-gold">#{s.number}</span>
                  <span className="tag">{s.planet}</span>
                  <span className="tag">{s.pillar}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: '#d9d3c3', margin: '0 0 1rem' }}>{s.description}</p>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>Qabalah ermetica</div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{s.hermetic}</p>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>Lettura thelemica</div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{s.thelemic}</p>
                </div>
                <hr className="gold-rule" />
                <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>Sentieri collegati</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {sPaths.map(pp => {
                    const l = letterMap[pp.hebrewLetterId]; const t = getTarotForPath(pp.id);
                    return (
                      <button key={pp.id} onClick={() => { setSelectedPath(pp.id); setSelectedSephirah(null); }}
                        style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '0.55rem 0.6rem', background: 'rgba(0,0,0,0.15)', border: '1px solid var(--border)', color: 'var(--text)', cursor: 'pointer', textAlign: 'left' }}>
                        <span style={{ fontFamily: 'Noto Serif Hebrew, serif', color: 'var(--gold)', fontSize: 18, width: 24, textAlign: 'center' }}>{l?.hebrew}</span>
                        <span style={{ flex: 1 }}>
                          <div style={{ fontSize: 12, color: 'var(--parchment)' }}>{t?.roman} {t?.name}</div>
                          <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>Sentiero {pp.number} · {pp.attribution}</div>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <Link to={`/sephiroth/${s.id}`} className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Apri scheda completa</Link>
              </div>
            )}

            {p && pLetter && pTarot && (
              <div className="fade-up" key={p.id}>
                <div className="section-kicker">Sentiero</div>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', marginBottom: 14 }}>
                  <div style={{ width: 64, height: 64, border: '1px solid var(--border-strong)', display: 'grid', placeItems: 'center', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 30, color: 'var(--gold-light)', flexShrink: 0 }}>{pLetter.hebrew}</div>
                  <div>
                    <h2 style={{ margin: 0, fontSize: 24, color: 'var(--parchment)' }}>Sentiero {p.number}</h2>
                    <div style={{ color: 'var(--text-muted)', fontFamily: 'EB Garamond, serif', fontSize: 17, fontStyle: 'italic' }}>{pLetter.name} · {pLetter.meaning}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                  <span className="tag tag-gold">{p.attributionSymbol} {p.attribution}</span>
                  <span className="tag">{pLetter.category}</span>
                  <span className="tag">{pTarot.roman} {pTarot.name}</span>
                </div>
                <p style={{ fontSize: 14, lineHeight: 1.8, color: '#d9d3c3', margin: '0 0 1rem' }}>{p.meaning}</p>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>Connessione</div>
                  <div style={{ fontSize: 14, color: 'var(--parchment)' }}>
                    <Link to={`/sephiroth/${p.connects[0]}`}>{sephirahMap[p.connects[0]]?.name}</Link>
                    <span style={{ color: 'var(--gold)', margin: '0 8px' }}>↔</span>
                    <Link to={`/sephiroth/${p.connects[1]}`}>{sephirahMap[p.connects[1]]?.name}</Link>
                  </div>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>Golden Dawn</div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{p.goldenDawn}</p>
                </div>
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 10, color: 'var(--gold)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 6 }}>Crowley / Thelema</div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>{p.crowley}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                  <Link to={`/paths/${p.id}`} className="btn btn-primary">Scheda sentiero</Link>
                  <Link to={`/tarot/${pTarot.id}`} className="btn">Arcano {pTarot.roman}</Link>
                  <Link to={`/letters/${pLetter.id}`} className="btn">Lettera</Link>
                </div>
              </div>
            )}

            {!s && !p && (
              <div style={{ color: 'var(--text-muted)', padding: '2rem 0', textAlign: 'center' }}>
                <p>Seleziona una Sephirah o un sentiero sull'Albero.</p>
              </div>
            )}

            <hr className="gold-rule" style={{ margin: '1.5rem 0' }} />
            <div className="section-kicker">I tre pilastri</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {pillars.map(pl => (
                <div key={pl.name} style={{ padding: '0.6rem 0', borderBottom: '1px solid rgba(198,164,92,0.08)' }}>
                  <div style={{ fontSize: 12, color: pl.color, fontFamily: 'Cinzel, serif' }}>{pl.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.6 }}>{pl.description}</div>
                </div>
              ))}
            </div>
            {settings.showDaath && (
              <div style={{ marginTop: 14, padding: '0.8rem', border: '1px dashed rgba(167,169,178,0.35)', background: 'rgba(0,0,0,0.12)' }}>
                <div style={{ fontFamily: 'Cinzel, serif', color: '#cfcfd6', fontSize: 13 }}>Da'at <span className="font-hebrew" style={{ marginLeft: 8 }}>דעת</span></div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7, margin: '6px 0 0' }}>{daathNote.description}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
