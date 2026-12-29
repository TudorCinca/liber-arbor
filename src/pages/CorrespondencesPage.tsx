import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { correspondences, traditions, sephiroth, paths, tarotCards, letterMap } from '../data';
import { useStore } from '../hooks/useStore';
import type { TraditionId } from '../types';

export default function CorrespondencesPage() {
  const { settings, updateSettings } = useStore();
  const [q, setQ] = useState('');
  const [type, setType] = useState('all');
  const [trad, setTrad] = useState<TraditionId | 'all'>('all');

  const types = useMemo(() => Array.from(new Set(correspondences.flatMap(c => [c.fromType, c.toType]))).sort(), []);
  const active = settings.activeTraditions;

  const rows = useMemo(() => {
    const qq = q.toLowerCase().trim();
    return correspondences.filter(c => {
      if (trad !== 'all' && c.tradition !== trad) return false;
      if (!active.includes(c.tradition) && trad === 'all') return false;
      if (type !== 'all' && c.fromType !== type && c.toType !== type) return false;
      if (qq) {
        const hay = `${c.fromLabel} ${c.toLabel} ${c.relation} ${c.note} ${c.source} ${c.fromType} ${c.toType}`.toLowerCase();
        if (!hay.includes(qq)) return false;
      }
      return true;
    }).slice(0, 250);
  }, [q, type, trad, active]);

  const toggleTradition = (id: TraditionId) => {
    const has = active.includes(id);
    const next = has ? active.filter(x => x !== id) : [...active, id];
    updateSettings({ activeTraditions: next.length ? next : [id] });
  };

  // comparison example
  const [compareEntity, setCompareEntity] = useState('aleph');
  const compareOptions = [
    { id: 'aleph', label: 'Aleph (lettera/sentiero 11)', kind: 'letter' },
    { id: 'tiphereth', label: 'Tiphereth (Sephirah)', kind: 'sephirah' },
    { id: 'aeon', label: 'The Aeon (Tarot)', kind: 'tarot' },
    { id: 'shin', label: 'Shin (lettera)', kind: 'letter' },
  ];

  const comparison = useMemo(() => {
    if (compareEntity === 'aleph') return {
      title: 'Aleph / Fool / Aria',
      cols: [
        { t: 'Sepher Yetzirah', v: 'Madre: Aria. Equilibrio tra Acqua (Mem) e Fuoco (Shin); associata al petto e al respiro cosmico (secondo la tradizione).' },
        { t: 'Golden Dawn', v: 'Sentiero 11 (Kether–Chokmah). Lettera Aleph, elemento Aria, Arcano 0 The Fool. Intelligenza Scintillante.' },
        { t: 'Crowley / Thoth', v: 'The Fool come spirito libero, salto nel vuoto, potenziale puro. Aleph = respiro/aria; enfasi sulla spontaneità cosmica.' },
        { t: 'Kabbalah ebraica', v: 'Aleph come principio silente/trascendente dell\'alfabeto; usi mistici variano. Non identificare automaticamente con la carta Fool senza mediazione storica.' },
      ]
    };
    if (compareEntity === 'tiphereth') return {
      title: 'Tiphereth / Bellezza',
      cols: [
        { t: 'Kabbalah ebraica', v: 'Tiferet: armonia, bellezza, misericordia equilibrata; associata simbolicamente allo Zeir Anpin in molte letture.' },
        { t: 'Golden Dawn', v: 'Sole, centro dell\'Albero, coscienza del Sé superiore; croce rosata e iniziazione.' },
        { t: 'Crowley / Thelema', v: 'Centro solare e coordinazione dell\'opera; associato alla Vera Volontà in equilibrio, senza sovrapposizioni automatiche cristologiche.' },
        { t: 'Sepher Yetzirah', v: 'Sesta Sephirah tra le dieci; posizione strutturale nel sistema delle emanazioni/limiti (secondo recensione).' },
      ]
    };
    if (compareEntity === 'aeon') return {
      title: 'The Aeon (Thoth) vs Judgement',
      cols: [
        { t: 'Tarot Thoth / Crowley', v: 'The Aeon (XX): Stele della Rivelazione, Nuit/Hadit/Ra-Hoor-Khuit, formula dell\'Eone di Horus. Rinominazione intenzionale.' },
        { t: 'Rider-Waite-Smith', v: 'Judgement (XX): risveglio, chiamata angelica, resurrezione. Iconografia e teologia diverse.' },
        { t: 'Golden Dawn', v: 'Sentiero 31, Shin, Fuoco/Spirito. La base attributiva (Shin/Fuoco) è condivisa, ma l\'interpretazione Thoth è specificamente thelemica.' },
        { t: 'Sepher Yetzirah', v: 'Shin come Madre (Fuoco). Il testo non contiene la dottrina dell\'Aeon di Horus: è un collegamento posteriore.' },
      ]
    };
    return {
      title: 'Shin / Fuoco',
      cols: [
        { t: 'Sepher Yetzirah', v: 'Madre: Fuoco. Equilibrio con Aleph (Aria) e Mem (Acqua); una delle tre lettere madri.' },
        { t: 'Golden Dawn', v: 'Sentiero 31 (Hod–Malkuth), elemento Fuoco/Spirito, associato a Judgement/Aeon nel continuum di attribuzioni.' },
        { t: 'Crowley / Thoth', v: 'The Aeon: fuoco della nuova formula eonica. Shin come fiamma triadica visibile nell\'iconografia thelemica.' },
        { t: 'Kabbalah ebraica', v: 'Shin ha valore simbolico forte (es. Shaddai, mezuzah) ma le applicazioni ermetiche/tarologiche sono sviluppi successivi.' },
      ]
    };
  }, [compareEntity]);

  return (
    <div className="fade-up" style={{ maxWidth: 1500, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Sistema di correlazioni</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Corrispondenze</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900, lineHeight: 1.8 }}>
          Ogni relazione è attribuita a una tradizione. Attiva/disattiva i profili per confrontare senza appiattire le differenze.
        </p>
      </div>

      <div className="panel" style={{ padding: '1rem', marginBottom: 18 }}>
        <div className="section-kicker">Profili di tradizione attivi</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {traditions.map(t => {
            const on = active.includes(t.id);
            return (
              <button key={t.id} className={`btn ${on ? 'btn-primary' : 'btn-ghost'}`} onClick={() => toggleTradition(t.id)} title={t.description}>
                <span style={{ width: 8, height: 8, borderRadius: 99, background: on ? t.color : '#555', display: 'inline-block' }} />
                {t.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel" style={{ padding: '1rem', marginBottom: 18 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 220px 220px', gap: 10 }} className="filters-grid">
          <input className="input" placeholder="Filtra per termine (es. Venere, The Fool, Binah...)" value={q} onChange={e => setQ(e.target.value)} />
          <select className="input" value={type} onChange={e => setType(e.target.value)}>
            <option value="all">Tutti i tipi</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="input" value={trad} onChange={e => setTrad(e.target.value as any)}>
            <option value="all">Tutte le tradizioni attive</option>
            {traditions.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--text-muted)' }}>{rows.length} corrispondenze mostrate</div>
      </div>

      <div className="panel" style={{ overflowX: 'auto', marginBottom: 18 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, minWidth: 900 }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--gold)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              <th style={{ padding: '0.85rem 1rem' }}>Da</th>
              <th style={{ padding: '0.85rem 1rem' }}>Relazione</th>
              <th style={{ padding: '0.85rem 1rem' }}>A</th>
              <th style={{ padding: '0.85rem 1rem' }}>Tradizione</th>
              <th style={{ padding: '0.85rem 1rem' }}>Affidabilità</th>
              <th style={{ padding: '0.85rem 1rem' }}>Fonte / Nota</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => {
              const t = traditions.find(x => x.id === r.tradition);
              return (
                <tr key={r.id} style={{ borderBottom: '1px solid rgba(198,164,92,0.07)', verticalAlign: 'top' }}>
                  <td style={{ padding: '0.75rem 1rem' }}><span style={{ color: 'var(--text-muted)', fontSize: 10, textTransform: 'uppercase' }}>{r.fromType}</span><div style={{ color: 'var(--parchment)' }}>{r.fromLabel}</div></td>
                  <td style={{ padding: '0.75rem 1rem', color: '#d8ccb0' }}>{r.relation}</td>
                  <td style={{ padding: '0.75rem 1rem' }}><span style={{ color: 'var(--text-muted)', fontSize: 10, textTransform: 'uppercase' }}>{r.toType}</span><div style={{ color: 'var(--parchment)' }}>{r.toLabel}</div></td>
                  <td style={{ padding: '0.75rem 1rem' }}><span className="tag" style={{ borderColor: `${t?.color}55`, color: t?.color }}>{t?.short}</span></td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{r.confidence}</td>
                  <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                    <div style={{ fontSize: 11, color: '#cfc6aa' }}>{r.source}</div>
                    <div>{r.note}</div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="panel" style={{ padding: '1.25rem' }}>
        <div className="section-kicker">Studio comparativo</div>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 0 }}>Seleziona un'entità e confronta come viene letta dalle diverse tradizioni.</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          {compareOptions.map(o => (
            <button key={o.id} className={`btn ${compareEntity === o.id ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setCompareEntity(o.id)}>{o.label}</button>
          ))}
        </div>
        <h3 style={{ margin: '0 0 12px', color: 'var(--parchment)' }}>{comparison.title}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0,1fr))', gap: 12 }} className="compare-grid">
          {comparison.cols.map(col => (
            <div key={col.t} style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
              <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 12, marginBottom: 8 }}>{col.t}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75 }}>{col.v}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media (max-width: 980px){ .filters-grid,.compare-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
