import { Link } from 'react-router-dom';
import { books } from '../data';

const crowleyBooks = books.filter(b => b.tradition === 'crowley_thelema' || b.tradition === 'tarot_thoth');

export default function CrowleyThelemaPage() {
  return (
    <div className="fade-up" style={{ maxWidth: 1300, margin: '0 auto' }}>
      <div style={{ marginBottom: 20 }}>
        <div className="section-kicker">Tradizione occidentale / Thelema</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Aleister Crowley & Thelema</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 8, maxWidth: 900, lineHeight: 1.8 }}>
          Modulo di studio critico: contesto storico, concetti chiave e testi. Le idee thelemiche sono presentate come tradizione religiosa/filosofica specifica, non come fatti scientifici.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '260px minmax(0,1fr)', gap: 18 }} className="two-col">
        <div className="panel" style={{ padding: '1rem', alignSelf: 'start', position: 'sticky', top: 10 }}>
          <div className="section-kicker">Sezioni</div>
          {['#biografia','#thelema','#qabalah','#magick','#testi'].map((href, i) => {
            const labels = ['Biografia e contesto','Thelema','Qabalah ermetica','Magick','Testi principali'];
            return <a key={href} href={href} style={{ display: 'block', padding: '0.6rem 0', borderBottom: '1px solid rgba(198,164,92,0.08)', fontSize: 13, color: 'var(--parchment)' }}>{labels[i]}</a>;
          })}
          <hr className="gold-rule" />
          <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Collegamenti rapidi: <Link to="/tarot">Tarot Thoth</Link>, <Link to="/paths">Sentieri</Link>, <Link to="/correspondences">Corrispondenze</Link>.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <section id="biografia" className="panel" style={{ padding: '1.5rem' }}>
            <div className="section-kicker">A. Biografia e contesto storico</div>
            <h2 style={{ marginTop: 0 }}>Aleister Crowley (1875–1947)</h2>
            <div className="prose-esoteric" style={{ fontSize: 14, lineHeight: 1.9 }}>
              <p>Edward Alexander Crowley, noto come Aleister Crowley, fu scrittore, poeta, alpinista e figura centrale dell'occultismo occidentale del primo Novecento. Entrò nell'Hermetic Order of the Golden Dawn, poi sviluppò un proprio sistema sintetico che chiamò Thelema.</p>
              <p>Il suo lavoro si colloca tra esoterismo vittoriano/edwardiano, revival magico, orientalismo, studio comparato di religioni e pratiche rituali. È una figura controversa: va studiata con rigore storico, senza agiografia né demonizzazione.</p>
              <p>Nel 1904, al Cairo, Crowley riferì la ricezione del <em>Liber AL vel Legis</em> (The Book of the Law), testo fondativo della Thelema. La valutazione di questo evento appartiene alla fede/interpretazione dei thelemiti; storicamente si tratta di un episodio centrale nella biografia e nella dottrina crowleyana.</p>
            </div>
          </section>

          <section id="thelema" className="panel" style={{ padding: '1.5rem' }}>
            <div className="section-kicker">B. Thelema</div>
            <h2 style={{ marginTop: 0 }}>La legge di Thelema</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 14 }} className="detail-grid">
              <Concept title="The Book of the Law (Liber AL)" body="Testo centrale ricevuto nel 1904. Struttura in tre capitoli associati a Nuit, Hadit e Ra-Hoor-Khuit. Fondamento dottrinale della Thelema." />
              <Concept title="«Do what thou wilt»" body="Formula spesso fraintesa: nella Thelema non significa 'fai ciò che vuoi' in senso impulsivo, ma agire secondo la propria Vera Volontà. La citazione va letta nel contesto del testo e della tradizione thelemica." />
              <Concept title="Vera Volontà (True Will)" body="Concetto di vocazione/natura profonda. La disciplina magica e etica, nella lettura thelemica, serve a scoprirla e realizzarla." />
              <Concept title="Aeon di Horus" body="Crowley propone una periodizzazione mitico-storica (Iside, Osiride, Horus). È un modello interno alla Thelema, non una cronologia storica scientifica." />
              <Concept title="Nuit" body="Principio cosmico di espansione, spazio, possibilità. Figura centrale nel primo capitolo di Liber AL." />
              <Concept title="Hadit" body="Principio puntiforme, moto, interiorità. Complementare a Nuit nella cosmologia thelemica." />
              <Concept title="Ra-Hoor-Khuit" body="Figura del terzo capitolo, associata all'aeon di Horus e alla forma attiva/solare della divinità nel sistema thelemico." />
              <Concept title="Amore sotto Volontà" body="«Love is the law, love under will» è la formula complementare: unione e relazione, ma ordinate dalla Volontà." />
            </div>
          </section>

          <section id="qabalah" className="panel" style={{ padding: '1.5rem' }}>
            <div className="section-kicker">C. Qabalah ermetica</div>
            <h2 style={{ marginTop: 0 }}>L'Albero come mappa operativa</h2>
            <div className="prose-esoteric" style={{ fontSize: 14, lineHeight: 1.9 }}>
              <p>Crowley adottò e rielaborò la Qabalah ermetica della Golden Dawn, usandola come linguaggio di corrispondenza universale. In <em>777</em> raccolse tabelle che collegano Sephiroth, sentieri, pianeti, divinità, colori, droghe, virtù e simboli.</p>
              <p>Questo approccio è utile per lo studio comparativo, ma richiede cautela: una tabella di corrispondenze non è una prova storica che due tradizioni dicano la stessa cosa. Per questo Liber Arbor separa i profili di tradizione.</p>
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <Link to="/correspondences" className="btn">Vedi corrispondenze</Link>
              <Link to="/graph" className="btn">Knowledge graph</Link>
              <Link to="/paths" className="btn">22 sentieri</Link>
            </div>
          </section>

          <section id="magick" className="panel" style={{ padding: '1.5rem' }}>
            <div className="section-kicker">D. Magick</div>
            <h2 style={{ marginTop: 0 }}>Teoria e pratica</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0,1fr))', gap: 14 }} className="detail-grid">
              <Concept title="Definizione" body="Crowley definisce Magick come la scienza e l'arte di causare cambiamento in conformità con la Volontà. (Definizione attribuita a Crowley; consultare il testo originale per la formulazione esatta.)" />
              <Concept title="Magick vs Mysticism" body="Crowley distingue tra approccio magico (attivo, volontà, cambiamento) e mistico (unione/contemplazione), pur vedendo possibili convergenze." />
              <Concept title="Volontà e disciplina" body="La pratica richiede addestramento, registrazione, attenzione e chiarezza dell'intento. Non è riducibile a desiderio occasionale." />
              <Concept title="Simbolismo rituale" body="Il rituale è un linguaggio: concentra immaginazione, gesto, parola e intenzione. La sua efficacia è interpretata diversamente dalle varie scuole." />
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 14, lineHeight: 1.7, borderTop: '1px solid var(--border)', paddingTop: 12 }}>
              Nota: questo modulo è informativo/storico. Non fornisce istruzioni operative per rituali, danni o pratiche rischiose.
            </p>
          </section>

          <section id="testi" className="panel" style={{ padding: '1.5rem' }}>
            <div className="section-kicker">E. Testi principali</div>
            <h2 style={{ marginTop: 0 }}>Opere chiave</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {crowleyBooks.map(b => (
                <div key={b.id} style={{ padding: '1rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.12)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                    <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--parchment)', fontSize: 15 }}>{b.title}</div>
                    <span className="tag">{b.year}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--gold)', marginTop: 4 }}>{b.author}</div>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: '8px 0 0' }}>{b.description}</p>
                  <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>{b.topics.map(t => <span key={t} className="tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <style>{`@media (max-width: 980px){ .two-col{ grid-template-columns: 1fr !important; } .detail-grid{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

function Concept({ title, body }: { title: string; body: string }) {
  return (
    <div style={{ padding: '0.9rem', border: '1px solid var(--border)', background: 'rgba(0,0,0,0.1)' }}>
      <div style={{ fontFamily: 'Cinzel, serif', color: 'var(--gold)', fontSize: 13, marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75 }}>{body}</div>
    </div>
  );
}
