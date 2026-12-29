import { useRef, useState } from 'react';
import { useStore } from '../hooks/useStore';
import { traditions } from '../data';
import type { TraditionId } from '../types';

export default function SettingsPage() {
  const { settings, updateSettings } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState('');

  const toggleTradition = (id: TraditionId) => {
    const has = settings.activeTraditions.includes(id);
    const next = has ? settings.activeTraditions.filter(x => x !== id) : [...settings.activeTraditions, id];
    updateSettings({ activeTraditions: next.length ? next : [id] });
  };

  const exportAll = () => {
    const data: Record<string, unknown> = {};
    for (const key of ['la_settings', 'la_history', 'la_favorites', 'la_journal', 'la_study', 'la_gematria', 'la_library_personal']) {
      const v = localStorage.getItem(key);
      if (v) try { data[key] = JSON.parse(v); } catch { data[key] = v; }
    }
    const blob = new Blob([JSON.stringify({ app: 'Liber Arbor', version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'liber-arbor-backup.json'; a.click(); URL.revokeObjectURL(a.href);
    setMsg('Backup esportato.');
  };

  const importAll = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const data = parsed.data || parsed;
      for (const [k, v] of Object.entries(data)) {
        if (typeof k === 'string' && k.startsWith('la_')) localStorage.setItem(k, JSON.stringify(v));
      }
      setMsg('Backup importato. Ricarica la pagina per applicare.');
    } catch (e: any) {
      setMsg('Errore import: ' + (e?.message || 'file non valido'));
    }
  };

  const reset = () => {
    if (!confirm('Cancellare tutti i dati locali di Liber Arbor (note, preferiti, cronologia, impostazioni)?')) return;
    for (const key of ['la_settings', 'la_history', 'la_favorites', 'la_journal', 'la_study', 'la_gematria', 'la_library_personal']) localStorage.removeItem(key);
    location.reload();
  };

  return (
    <div className="fade-up" style={{ maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Configurazione</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Impostazioni</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.8 }}>
          Preferenze locali. Nessun dato viene inviato a server da questa applicazione (salvo chiamata Oracle se configuri un provider esterno).
        </p>
      </div>

      {msg && <div style={{ marginBottom: 14, padding: '0.8rem 1rem', border: '1px solid var(--border-strong)', color: 'var(--gold)', background: 'rgba(198,164,92,0.06)' }}>{msg}</div>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <section className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Aspetto</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className={`btn ${settings.theme === 'dark' ? 'btn-primary' : ''}`} onClick={() => updateSettings({ theme: 'dark' })}>Tema Notte</button>
            <button className={`btn ${settings.theme === 'parchment' ? 'btn-primary' : ''}`} onClick={() => updateSettings({ theme: 'parchment' })}>Tema Pergamena</button>
          </div>
          <label style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, fontSize: 14, color: 'var(--text-muted)' }}>
            <input type="checkbox" checked={settings.showDaath} onChange={e => updateSettings({ showDaath: e.target.checked })} />
            Mostra Da'at sull'Albero (concetto controverso / non-Sephirah)
          </label>
        </section>

        <section className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Profili di tradizione attivi</div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 0 }}>Controllano quali corrispondenze vengono evidenziate nelle pagine che usano filtri di tradizione.</p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {traditions.map(t => {
              const on = settings.activeTraditions.includes(t.id);
              return <button key={t.id} className={`btn ${on ? 'btn-primary' : 'btn-ghost'}`} onClick={() => toggleTradition(t.id)}>{t.name}</button>;
            })}
          </div>
        </section>

        <section className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Oracle / AI (opzionale)</div>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 0, lineHeight: 1.8 }}>
            Di default Oracle usa il motore locale (nessuna chiave). Puoi configurare un endpoint OpenAI-compatible per risposte più fluenti. La chiave viene salvata <strong>solo nel localStorage del tuo browser</strong>; per uso in produzione è preferibile un backend proxy.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 10, alignItems: 'center' }} className="settings-grid">
            <label style={{ fontSize: 13, color: 'var(--text-muted)' }}>Provider</label>
            <select className="input" value={settings.oracleProvider} onChange={e => updateSettings({ oracleProvider: e.target.value as any })}>
              <option value="local">Locale (consigliato, offline)</option>
              <option value="openai-compatible">OpenAI-compatible (opzionale)</option>
            </select>
            <label style={{ fontSize: 13, color: 'var(--text-muted)' }}>Endpoint</label>
            <input className="input" placeholder="https://api.openai.com/v1" value={settings.oracleEndpoint} onChange={e => updateSettings({ oracleEndpoint: e.target.value })} />
            <label style={{ fontSize: 13, color: 'var(--text-muted)' }}>Modello</label>
            <input className="input" placeholder="gpt-4o-mini" value={settings.oracleModel} onChange={e => updateSettings({ oracleModel: e.target.value })} />
            <label style={{ fontSize: 13, color: 'var(--text-muted)' }}>API Key (locale)</label>
            <input className="input" type="password" placeholder="sk-..." value={settings.oracleApiKey} onChange={e => updateSettings({ oracleApiKey: e.target.value })} />
          </div>
        </section>

        <section className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Backup & dati locali</div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={exportAll}>Esporta backup JSON</button>
            <button className="btn" onClick={() => fileRef.current?.click()}>Importa backup</button>
            <button className="btn" onClick={reset} style={{ borderColor: 'rgba(116,30,53,0.6)', color: '#d48a9a' }}>Reset dati locali</button>
            <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={e => { const f = e.target.files?.[0]; if (f) importAll(f); e.target.value = ''; }} />
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 12, lineHeight: 1.7 }}>
            Il backup include: impostazioni, cronologia, preferiti, diario, progresso studio, cronologia gematria, risorse biblioteca personali.
          </p>
        </section>

        <section className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Informazioni progetto</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.9 }}>
            <p style={{ marginTop: 0 }}><strong style={{ color: 'var(--parchment)' }}>LIBER ARBOR</strong> — The Esoteric Knowledge Engine. Versione MVP locale (React + Vite + TypeScript).</p>
            <p>Principi: distinzione tra tradizioni, attribuzioni documentate, nessuna citazione inventata, fonti dichiarate, modalità offline-first.</p>
            <p style={{ marginBottom: 0 }}>Limitazioni MVP: immagini del Tarot Thoth non incluse (copyright); Oracle locale è basato su ricerca nel dataset (non un LLM); contenuti testuali sono curati ma non sostituiscono edizioni critiche.</p>
          </div>
        </section>
      </div>

      <style>{`@media (max-width: 800px){ .settings-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
