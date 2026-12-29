import { useEffect, useMemo, useRef, useState } from 'react';
import cytoscape, { type Core } from 'cytoscape';
import { useNavigate } from 'react-router-dom';
import { sephiroth, paths, tarotCards, hebrewLetters, letterMap, sephirahMap, tarotMap } from '../data';

type NodeKind = 'sephirah' | 'path' | 'tarot' | 'letter' | 'attrib';

interface GraphNode { data: { id: string; label: string; kind: NodeKind; route?: string; meta?: string }; }
interface GraphEdge { data: { id: string; source: string; target: string; label: string }; }

function buildGraph(showLetters: boolean, showTarot: boolean, showAttrib: boolean) {
  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const seen = new Set<string>();
  const addNode = (n: GraphNode) => { if (seen.has(n.data.id)) return; seen.add(n.data.id); nodes.push(n); };
  const addEdge = (e: GraphEdge) => { if (seen.has(e.data.id)) return; seen.add(e.data.id); edges.push(e); };

  for (const s of sephiroth) addNode({ data: { id: `s:${s.id}`, label: s.name, kind: 'sephirah', route: `/sephiroth/${s.id}`, meta: s.meaning } });

  for (const p of paths) {
    const letter = letterMap[p.hebrewLetterId];
    const tarot = tarotMap[p.tarotId];
    addNode({ data: { id: `p:${p.id}`, label: `P${p.number} ${letter?.name || ''}`, kind: 'path', route: `/paths/${p.id}`, meta: `${p.attribution}` } });
    addEdge({ data: { id: `e:p${p.id}-s1`, source: `p:${p.id}`, target: `s:${p.connects[0]}`, label: 'connette' } });
    addEdge({ data: { id: `e:p${p.id}-s2`, source: `p:${p.id}`, target: `s:${p.connects[1]}`, label: 'connette' } });

    if (showLetters && letter) {
      addNode({ data: { id: `l:${letter.id}`, label: `${letter.hebrew} ${letter.name}`, kind: 'letter', route: `/letters/${letter.id}`, meta: letter.meaning } });
      addEdge({ data: { id: `e:p${p.id}-l${letter.id}`, source: `p:${p.id}`, target: `l:${letter.id}`, label: 'lettera' } });
    }
    if (showTarot && tarot) {
      addNode({ data: { id: `t:${tarot.id}`, label: `${tarot.roman} ${tarot.name}`, kind: 'tarot', route: `/tarot/${tarot.id}`, meta: tarot.nameIt } });
      addEdge({ data: { id: `e:p${p.id}-t${tarot.id}`, source: `p:${p.id}`, target: `t:${tarot.id}`, label: 'arcano' } });
    }
    if (showAttrib) {
      const aid = `a:${p.attribution}`;
      addNode({ data: { id: aid, label: `${p.attributionSymbol} ${p.attribution}`, kind: 'attrib', meta: p.attributionType } });
      addEdge({ data: { id: `e:p${p.id}-a${p.attribution}`, source: `p:${p.id}`, target: aid, label: 'attribuzione' } });
    }
  }
  return { nodes, edges };
}

const kindColor: Record<NodeKind, string> = {
  sephirah: '#E7CB83',
  path: '#8fb3ff',
  tarot: '#d48a9a',
  letter: '#c4b0dd',
  attrib: '#9fd3a7',
};

export default function GraphPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<Core | null>(null);
  const navigate = useNavigate();
  const [showLetters, setShowLetters] = useState(true);
  const [showTarot, setShowTarot] = useState(true);
  const [showAttrib, setShowAttrib] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<{ label: string; kind: string; meta?: string; route?: string } | null>(null);

  const elements = useMemo(() => buildGraph(showLetters, showTarot, showAttrib), [showLetters, showTarot, showAttrib]);

  useEffect(() => {
    if (!containerRef.current) return;
    cyRef.current?.destroy();
    const cy = cytoscape({
      container: containerRef.current,
      elements: [...elements.nodes, ...elements.edges] as any,
      style: [
        { selector: 'node', style: { 'label': 'data(label)', 'color': '#e8dfc8', 'font-size': 9, 'text-valign': 'center', 'text-halign': 'center', 'text-wrap': 'wrap', 'text-max-width': '80px', 'background-color': '#334', 'width': 28, 'height': 28, 'border-width': 1, 'border-color': '#C6A45C', 'font-family': 'Inter, sans-serif' } },
        { selector: 'node[kind="sephirah"]', style: { 'background-color': '#2a2340', 'border-color': '#E7CB83', 'border-width': 2, 'width': 44, 'height': 44, 'font-size': 10, 'font-family': 'Cinzel, serif', 'color': '#F3E2A8' } },
        { selector: 'node[kind="path"]', style: { 'background-color': '#162038', 'border-color': '#8fb3ff', 'width': 22, 'height': 22, 'font-size': 7 } },
        { selector: 'node[kind="tarot"]', style: { 'background-color': '#3a1e2a', 'border-color': '#d48a9a', 'width': 34, 'height': 34, 'font-size': 8 } },
        { selector: 'node[kind="letter"]', style: { 'background-color': '#2a1f3a', 'border-color': '#c4b0dd', 'width': 30, 'height': 30, 'font-size': 10 } },
        { selector: 'node[kind="attrib"]', style: { 'background-color': '#183024', 'border-color': '#9fd3a7', 'width': 24, 'height': 24, 'font-size': 7 } },
        { selector: 'edge', style: { 'width': 1, 'line-color': 'rgba(198,164,92,0.25)', 'curve-style': 'bezier', 'target-arrow-shape': 'none', 'opacity': 0.7 } },
        { selector: '.faded', style: { 'opacity': 0.08 } },
        { selector: '.highlighted', style: { 'opacity': 1, 'border-width': 3, 'line-color': '#E7CB83' } },
      ],
      layout: { name: 'cose', animate: false, fit: true, padding: 30, nodeRepulsion: 9000, idealEdgeLength: 90, gravity: 0.25 } as any,
    });

    cy.on('tap', 'node', (evt) => {
      const d = evt.target.data();
      setSelected({ label: d.label, kind: d.kind, meta: d.meta, route: d.route });
      cy.elements().removeClass('highlighted faded');
      const neighborhood = evt.target.closedNeighborhood();
      cy.elements().addClass('faded');
      neighborhood.removeClass('faded').addClass('highlighted');
    });
    cy.on('tap', (evt) => { if (evt.target === cy) { cy.elements().removeClass('faded highlighted'); setSelected(null); } });

    cyRef.current = cy;
    return () => { cy.destroy(); };
  }, [elements]);

  useEffect(() => {
    const cy = cyRef.current;
    if (!cy) return;
    const q = query.toLowerCase().trim();
    cy.elements().removeClass('faded highlighted');
    if (!q) return;
    const matches = cy.nodes().filter(n => String(n.data('label')).toLowerCase().includes(q));
    if (matches.length > 0) {
      cy.elements().addClass('faded');
      matches.removeClass('faded').addClass('highlighted');
      matches.neighborhood().removeClass('faded').addClass('highlighted');
      cy.fit(matches, 80);
    }
  }, [query, elements]);

  return (
    <div className="fade-up" style={{ maxWidth: 1600, margin: '0 auto' }}>
      <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="section-kicker">Rete di relazioni</div>
          <h1 style={{ margin: 0, fontSize: 32, color: 'var(--gold-light)' }}>Knowledge Graph</h1>
          <p style={{ color: 'var(--text-muted)', marginTop: 6, maxWidth: 860 }}>
            Esplora le connessioni tra Sephiroth, sentieri, lettere, arcani e attribuzioni. Clicca un nodo per evidenziare i suoi legami.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 320px', gap: 18 }} className="graph-layout">
        <div className="panel" style={{ padding: '0.75rem' }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 10, alignItems: 'center' }}>
            <input className="input" style={{ maxWidth: 320 }} placeholder="Cerca nodo..." value={query} onChange={e => setQuery(e.target.value)} />
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 6, alignItems: 'center' }}><input type="checkbox" checked={showLetters} onChange={e => setShowLetters(e.target.checked)} /> Lettere</label>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 6, alignItems: 'center' }}><input type="checkbox" checked={showTarot} onChange={e => setShowTarot(e.target.checked)} /> Arcani</label>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', gap: 6, alignItems: 'center' }}><input type="checkbox" checked={showAttrib} onChange={e => setShowAttrib(e.target.checked)} /> Attribuzioni</label>
            <button className="btn btn-ghost" onClick={() => { cyRef.current?.fit(undefined, 30); cyRef.current?.elements().removeClass('faded highlighted'); setQuery(''); setSelected(null); }}>Reset</button>
          </div>
          <div ref={containerRef} style={{ width: '100%', height: 680, border: '1px solid rgba(198,164,92,0.12)', background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(71,52,95,0.18), transparent 75%)' }} />
        </div>

        <div className="panel" style={{ padding: '1.25rem', alignSelf: 'start' }}>
          <div className="section-kicker">Dettaglio nodo</div>
          {selected ? (
            <div>
              <div style={{ fontFamily: 'Cinzel, serif', fontSize: 20, color: 'var(--parchment)', marginBottom: 6 }}>{selected.label}</div>
              <div className="tag tag-gold" style={{ marginBottom: 10 }}>{selected.kind}</div>
              {selected.meta && <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75 }}>{selected.meta}</p>}
              {selected.route && <button className="btn btn-primary" onClick={() => navigate(selected.route!)}>Apri scheda</button>}
            </div>
          ) : (
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.75, margin: 0 }}>
              Clicca un nodo nel grafo per vedere i dettagli e navigare alla scheda. Usa i filtri per mostrare lettere, arcani e attribuzioni astrologiche.
            </p>
          )}

          <hr className="gold-rule" />
          <div className="section-kicker">Legenda</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {([['sephirah','Sephiroth'],['path','Sentieri'],['tarot','Arcani'],['letter','Lettere'],['attrib','Attribuzioni']] as [NodeKind,string][]).map(([k, label]) => (
              <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-muted)' }}>
                <span style={{ width: 12, height: 12, borderRadius: 99, background: kindColor[k], border: '1px solid rgba(255,255,255,0.2)' }} /> {label}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 980px){ .graph-layout{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
