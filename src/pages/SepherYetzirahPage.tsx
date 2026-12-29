import { Link } from 'react-router-dom';
import { hebrewLetters, paths, letterMap } from '../data';

const mothers = hebrewLetters.filter(l => l.category === 'madre');
const doubles = hebrewLetters.filter(l => l.category === 'doppia');
const simples = hebrewLetters.filter(l => l.category === 'semplice');

export default function SepherYetzirahPage() {
  return (
    <div className="fade-up" style={{ maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <div className="section-kicker">Testo fondativo</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Sepher Yetzirah</h1>
        <p style={{ fontFamily: 'EB Garamond, serif', fontSize: 20, color: '#d8ccb0', fontStyle: 'italic', margin: '8px 0 0' }}>
          Libro della Formazione — cosmologia delle lettere e dei numeri.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 18 }} className="sy-grid">
        <div className="panel" style={{ padding: '1.5rem' }}>
          <div className="section-kicker">Introduzione storica</div>
          <div className="prose-esoteric" style={{ fontSize: 14, lineHeight: 1.9 }}>
            <p>Il <em>Sepher Yetzirah</em> (ספר יצירה, "Libro della Formazione/Creazione") è uno dei testi più antichi e enigmatici della tradizione mistica ebraica. La sua datazione è incerta: gli studiosi la collocano in un arco che va dalla tarda antichità ai primi secoli medievali, con redazioni e recensioni differenti.</p>
            <p>Il testo descrive la creazione attraverso 32 "vie di sapienza misteriosa": 10 Sephiroth (numerazioni/emanazioni) e 22 lettere dell'alfabeto ebraico. Non è un manuale narrativo come la Genesi, ma una mappa cosmologica simbolica: numero, lettera e suono come strutture della realtà.</p>
            <p>Esistono recensioni principali (breve, lunga, Saadia Gaon e altre varianti). Questo significa che attribuzioni e dettagli possono cambiare tra manoscritti. Nel presente modulo le corrispondenze sono presentate come tradizioni da confrontare, non come un'unica versione dogmatica.</p>
          </div>

          <hr className="gold-rule" />
          <div className="section-kicker">Le 32 vie della sapienza</div>
          <div className="prose-esoteric" style={{ fontSize: 14, lineHeight: 1.9 }}>
            <p>La formula tradizionale parla di "32 vie misteriose". La divisione base è:</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, margin: '14px 0' }} className="detail-grid">
            <div style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
              <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 22 }}>10</div>
              <div style={{ fontSize: 13, color: 'var(--parchment)', marginTop: 4 }}>Sephiroth Belimah</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.7 }}>Le dieci numerazioni: principi della manifestazione. "Belimah" è tradizionalmente inteso come "chiuse", "ineffabili" o "dal nulla" (interpretazione discussa).</div>
              <Link to="/sephiroth" className="btn btn-ghost" style={{ paddingLeft: 0, marginTop: 8 }}>Vai alle Sephiroth →</Link>
            </div>
            <div style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
              <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 22 }}>22</div>
              <div style={{ fontSize: 13, color: 'var(--parchment)', marginTop: 4 }}>Lettere fondamento</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6, lineHeight: 1.7 }}>Le 22 lettere ebraiche, divise in 3 Madri, 7 Doppie e 12 Semplici. Sono i canali attraverso cui la forma si articola.</div>
              <Link to="/letters" className="btn btn-ghost" style={{ paddingLeft: 0, marginTop: 8 }}>Vai alle lettere →</Link>
            </div>
          </div>
          <p style={{ fontSize: 13, color: '#c9a86a', background: 'rgba(116,30,53,0.12)', border: '1px solid rgba(116,30,53,0.35)', padding: '0.8rem 1rem', lineHeight: 1.7 }}>
            <strong>Nota metodologica:</strong> "32 vie" è una categoria tradizionale. Non va confusa automaticamente con una singola mappa moderna dei 22 sentieri dell'Albero; i sistemi ermetici successivi hanno organizzato e adattato queste corrispondenze.
          </p>
        </div>

        <div className="panel" style={{ padding: '1.25rem' }}>
          <div className="section-kicker">Struttura rapida</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border)' }}><span style={{ color: 'var(--gold)' }}>Testo:</span> <span style={{ color: 'var(--text-muted)' }}>Sepher Yetzirah / ספר יצירה</span></div>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border)' }}><span style={{ color: 'var(--gold)' }}>Tema:</span> <span style={{ color: 'var(--text-muted)' }}>Creazione tramite numero, lettera e parola</span></div>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border)' }}><span style={{ color: 'var(--gold)' }}>Recensioni:</span> <span style={{ color: 'var(--text-muted)' }}>breve, lunga, Saadia Gaon, Gra (varianti)</span></div>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border)' }}><span style={{ color: 'var(--gold)' }}>Elementi:</span> <span style={{ color: 'var(--text-muted)' }}>10 Sephiroth + 22 lettere = 32 vie</span></div>
            <div style={{ padding: '0.75rem', border: '1px solid var(--border)' }}><span style={{ color: 'var(--gold)' }}>Lettere:</span> <span style={{ color: 'var(--text-muted)' }}>3 Madri, 7 Doppie, 12 Semplici</span></div>
          </div>
          <hr className="gold-rule" />
          <div className="section-kicker">Fonti consigliate</div>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.9 }}>
            <li>Aryeh Kaplan, <em>Sefer Yetzirah</em> (commentario)</li>
            <li>Gershom Scholem, studi sulla Kabbalah</li>
            <li>Confronto tra recensioni (testo critico)</li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }} className="panel">
        <div style={{ padding: '1.25rem 1.5rem' }}>
          <div className="section-kicker">Le Tre Madri (אמש)</div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.8, marginTop: 0 }}>Le Madri sono associate ai tre elementi primari e a un equilibrio cosmico (aria, acqua, fuoco). Nel Sepher Yetzirah governano anche dimensioni come testa/ventre/petto (con variazioni per recensione).</p>
        </div>
        <LetterTable letters={mothers} />
      </div>

      <div style={{ marginTop: 18 }} className="panel">
        <div style={{ padding: '1.25rem 1.5rem' }}>
          <div className="section-kicker">Le Sette Doppie (בגדכפרת)</div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.8, marginTop: 0 }}>Le doppie sono legate a coppie di opposti (vita/morte, pace/guerra, ecc.) e tradizionalmente ai sette pianeti. Le attribuzioni planetarie delle doppie variano tra recensioni e tra tradizione ebraica / uso ermetico: il confronto è parte dello studio.</p>
        </div>
        <LetterTable letters={doubles} />
      </div>

      <div style={{ marginTop: 18 }} className="panel">
        <div style={{ padding: '1.25rem 1.5rem' }}>
          <div className="section-kicker">Le Dodici Semplici (הוזחטילנסעצק)</div>
          <p style={{ color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.8, marginTop: 0 }}>Le semplici sono associate ai 12 segni zodiacali, a direzioni/mese e a qualità umane (vista, udito, ecc.). Nel sistema GD/Thoth, queste lettere diventano anche sentieri e arcani.</p>
        </div>
        <LetterTable letters={simples} />
      </div>

      <style>{`@media (max-width: 980px){ .sy-grid{ grid-template-columns: 1fr !important; } .detail-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function LetterTable({ letters }: { letters: typeof hebrewLetters }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ textAlign: 'left', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', color: 'var(--gold)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <th style={{ padding: '0.75rem 1rem' }}>Lettera</th>
            <th style={{ padding: '0.75rem 1rem' }}>Nome</th>
            <th style={{ padding: '0.75rem 1rem' }}>Valore</th>
            <th style={{ padding: '0.75rem 1rem' }}>Significato</th>
            <th style={{ padding: '0.75rem 1rem' }}>Attribuzione ermetica</th>
            <th style={{ padding: '0.75rem 1rem' }}>Sentiero</th>
          </tr>
        </thead>
        <tbody>
          {letters.map(l => {
            const path = paths.find(p => p.hebrewLetterId === l.id);
            return (
              <tr key={l.id} style={{ borderBottom: '1px solid rgba(198,164,92,0.08)' }}>
                <td style={{ padding: '0.75rem 1rem', fontFamily: 'Noto Serif Hebrew, serif', fontSize: 24, color: '#e7d8a8' }}>{l.hebrew}</td>
                <td style={{ padding: '0.75rem 1rem' }}><Link to={`/letters/${l.id}`}>{l.name}</Link></td>
                <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{l.value}{l.finalValue ? ` / ${l.finalValue}` : ''}</td>
                <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{l.meaning}</td>
                <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>{l.hermeticAttribution}</td>
                <td style={{ padding: '0.75rem 1rem' }}>{path ? <Link to={`/paths/${path.id}`}>{path.number}</Link> : '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
