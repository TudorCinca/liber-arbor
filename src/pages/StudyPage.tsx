import { Link, useParams } from 'react-router-dom';
import { studyPaths } from '../data';
import { useStore } from '../hooks/useStore';

export default function StudyPage() {
  const { id } = useParams();
  const { studyProgress, toggleLesson } = useStore();
  const selected = studyPaths.find(p => p.id === id);

  if (selected) {
    const done = studyProgress[selected.id] || [];
    const pct = Math.round((done.length / selected.lessons.length) * 100);
    return (
      <div className="fade-up" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <Link to="/study" className="btn btn-ghost" style={{ paddingLeft: 0, marginBottom: 8 }}>← Tutti i percorsi</Link>
        <div className="panel" style={{ padding: '1.5rem', marginBottom: 18 }}>
          <div className="section-kicker">Percorso di studio</div>
          <h1 style={{ margin: 0, fontSize: 30, color: 'var(--gold-light)' }}>{selected.title}</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.8 }}>{selected.description}</p>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
            <span className="tag tag-gold">{selected.level}</span>
            <span className="tag">{done.length}/{selected.lessons.length} lezioni</span>
            <span style={{ color: 'var(--gold)', fontFamily: 'Cinzel, serif' }}>{pct}%</span>
          </div>
          <div style={{ height: 4, background: 'rgba(198,164,92,0.12)', marginTop: 12 }}>
            <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, var(--gold), var(--gold-light))', transition: 'width 250ms' }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {selected.lessons.map((lesson, i) => {
            const isDone = done.includes(lesson.id);
            return (
              <div key={lesson.id} className="panel" style={{ padding: '1.25rem', borderColor: isDone ? 'rgba(198,164,92,0.45)' : undefined }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <button onClick={() => toggleLesson(selected.id, lesson.id)}
                    aria-label={isDone ? 'Segna come non completata' : 'Segna come completata'}
                    style={{ width: 28, height: 28, border: '1px solid var(--border-strong)', background: isDone ? 'rgba(198,164,92,0.18)' : 'transparent', color: 'var(--gold)', cursor: 'pointer', flexShrink: 0, marginTop: 2 }}>
                    {isDone ? '✓' : ''}
                  </button>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>Lezione {i + 1}</div>
                    <h3 style={{ margin: '4px 0 6px', fontSize: 20, color: 'var(--parchment)' }}>{lesson.title}</h3>
                    <p style={{ margin: '0 0 10px', color: '#d8ccb0', fontSize: 14, lineHeight: 1.75 }}>{lesson.summary}</p>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 14, lineHeight: 1.85 }}>{lesson.content}</p>
                    {lesson.refs && lesson.refs.length > 0 && (
                      <div style={{ marginTop: 10, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        {lesson.refs.map(r => (
                          <Link key={r.id} to={r.type === 'sephirah' ? `/sephiroth/${r.id}` : r.type === 'tarot' ? `/tarot/${r.id}` : r.type === 'letter' ? `/letters/${r.id}` : `/paths/${r.id}`} className="tag tag-gold">
                            {r.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="fade-up" style={{ maxWidth: 1400, margin: '0 auto' }}>
      <div style={{ marginBottom: 18 }}>
        <div className="section-kicker">Apprendimento guidato</div>
        <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Percorsi di Studio</h1>
        <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 900, lineHeight: 1.8 }}>
          Percorsi progressivi per orientarsi tra Kabbalah, Sepher Yetzirah, Qabalah ermetica e Thelema. Il progresso è salvato localmente.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 16 }}>
        {studyPaths.map(p => {
          const done = (studyProgress[p.id] || []).length;
          const pct = Math.round((done / p.lessons.length) * 100);
          return (
            <Link key={p.id} to={`/study/${p.id}`} className="panel card-hover" style={{ padding: '1.25rem', display: 'block', color: 'inherit' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                <span className="tag tag-gold">{p.level}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{done}/{p.lessons.length}</span>
              </div>
              <h3 style={{ margin: '12px 0 6px', fontSize: 20, color: 'var(--parchment)' }}>{p.title}</h3>
              <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75 }}>{p.description}</p>
              <div style={{ height: 3, background: 'rgba(198,164,92,0.12)', marginTop: 14 }}>
                <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }} />
              </div>
              <div style={{ marginTop: 8, fontSize: 11, color: 'var(--gold)' }}>{pct}% completato</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
