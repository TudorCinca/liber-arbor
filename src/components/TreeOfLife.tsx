import { sephiroth, paths, sephirahMap, letterMap, getTarotForPath } from '../data';

interface Props {
  selectedSephirahId?: string | null;
  selectedPathId?: number | null;
  onSelectSephirah?: (id: string) => void;
  onSelectPath?: (id: number) => void;
  showDaath?: boolean;
  compact?: boolean;
  highlightSephirahIds?: string[];
  highlightPathIds?: number[];
}

const pos: Record<string, { x: number; y: number }> = {
  kether: { x: 300, y: 90 },
  chokmah: { x: 470, y: 190 },
  binah: { x: 130, y: 190 },
  daath: { x: 300, y: 250 },
  chesed: { x: 470, y: 340 },
  geburah: { x: 130, y: 340 },
  tiphereth: { x: 300, y: 440 },
  netzach: { x: 470, y: 590 },
  hod: { x: 130, y: 590 },
  yesod: { x: 300, y: 690 },
  malkuth: { x: 300, y: 830 },
};

const pillarColor: Record<string, string> = {
  sinistra: '#d48a9a',
  destra: '#8fb3ff',
  centro: '#E7CB83',
};

export default function TreeOfLife({
  selectedSephirahId, selectedPathId, onSelectSephirah, onSelectPath, showDaath = true, compact = false,
  highlightSephirahIds, highlightPathIds,
}: Props) {
  const r = compact ? 30 : 38;
  const w = 600;
  const h = 920;

  const isPathHighlighted = (id: number) => highlightPathIds ? highlightPathIds.includes(id) : false;
  const isSephHighlighted = (id: string) => highlightSephirahIds ? highlightSephirahIds.includes(id) : false;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" role="img" aria-label="Albero della Vita interattivo">
      <defs>
        <radialGradient id="g-gold" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#F3E2A8" />
          <stop offset="60%" stopColor="#C6A45C" />
          <stop offset="100%" stopColor="#7a5a28" />
        </radialGradient>
        <radialGradient id="g-dark" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#2a3458" />
          <stop offset="100%" stopColor="#0d1220" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glowStrong">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* background geometry */}
      <g opacity="0.18" stroke="#C6A45C" strokeWidth="0.8" fill="none">
        <circle cx="300" cy="440" r="240" />
        <circle cx="300" cy="440" r="330" />
        <line x1="300" y1="20" x2="300" y2="900" />
        <line x1="130" y1="120" x2="130" y2="660" />
        <line x1="470" y1="120" x2="470" y2="660" />
      </g>

      {/* pillars labels */}
      {!compact && (
        <g fontFamily="Cinzel, serif" fontSize="9" fill="#A7A9B2" letterSpacing="3" textAnchor="middle">
          <text x="130" y="40">SEVERITÀ</text>
          <text x="300" y="40">EQUILIBRIO</text>
          <text x="470" y="40">MISERICORDIA</text>
        </g>
      )}

      {/* paths */}
      <g>
        {paths.map(p => {
          const a = pos[p.connects[0]];
          const b = pos[p.connects[1]];
          if (!a || !b) return null;
          const active = selectedPathId === p.id;
          const hi = isPathHighlighted(p.id);
          const letter = letterMap[p.hebrewLetterId];
          const tarot = getTarotForPath(p.id);
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;
          return (
            <g key={p.id} className="path-line" onClick={() => onSelectPath?.(p.id)} style={{ cursor: 'pointer' }}>
              <line
                x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                stroke={active || hi ? '#E7CB83' : '#8a7a55'}
                strokeWidth={active || hi ? 4 : 2}
                strokeOpacity={active || hi ? 0.95 : 0.55}
                filter={active || hi ? 'url(#glow)' : undefined}
              />
              {/* hit area */}
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="transparent" strokeWidth="14" />
              {!compact && (
                <g transform={`translate(${midX},${midY})`}>
                  <rect x="-14" y="-10" width="28" height="20" rx="2" fill="#0d1220" fillOpacity="0.75" stroke={active ? '#E7CB83' : 'rgba(198,164,92,0.25)'} strokeWidth="0.6" />
                  <text x="0" y="5" textAnchor="middle" fontSize="13" fill={active ? '#E7CB83' : '#d8c88a'} fontFamily="Noto Serif Hebrew, serif">{letter?.hebrew}</text>
                </g>
              )}
              {active && tarot && !compact && (
                <text x={midX} y={midY + 24} textAnchor="middle" fontSize="7" fill="#C6A45C" fontFamily="Cinzel, serif" letterSpacing="1">
                  {tarot.roman} {tarot.name.toUpperCase()}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Daath */}
      {showDaath && (
        <g transform={`translate(${pos.daath.x},${pos.daath.y})`} opacity="0.75">
          <circle r={r - 6} fill="none" stroke="#A7A9B2" strokeWidth="1.2" strokeDasharray="4 3" />
          <text y="4" textAnchor="middle" fontSize="12" fill="#A7A9B2" fontFamily="Noto Serif Hebrew, serif">דעת</text>
          <text y={r + 10} textAnchor="middle" fontSize="8" fill="#A7A9B2" fontFamily="Cinzel, serif" letterSpacing="2">DA'AT</text>
        </g>
      )}

      {/* Sephiroth */}
      {sephiroth.map(s => {
        const p = pos[s.id];
        if (!p) return null;
        const selected = selectedSephirahId === s.id;
        const hi = isSephHighlighted(s.id);
        const col = pillarColor[s.pillar];
        return (
          <g key={s.id} transform={`translate(${p.x},${p.y})`}
            onClick={() => onSelectSephirah?.(s.id)}
            className={`sephirah-node ${selected ? 'selected' : ''}`}
            style={{ cursor: 'pointer' }}>
            {(selected || hi) && <circle r={r + 10} fill="none" stroke={col} strokeWidth="1.5" opacity="0.8" filter="url(#glowStrong)" />}
            <circle r={r + 4} fill="none" stroke={col} strokeWidth="0.8" opacity="0.5" />
            <circle r={r} fill="url(#g-dark)" stroke={selected ? '#E7CB83' : col} strokeWidth={selected ? 2.2 : 1.4} />
            <circle r={r - 5} fill="none" stroke="rgba(198,164,92,0.35)" strokeWidth="0.7" />
            <text y="-4" textAnchor="middle" fontSize="16" fill="#E7CB83" fontFamily="Noto Serif Hebrew, serif">{s.hebrew}</text>
            <text y="14" textAnchor="middle" fontSize="8" fill="#cfc6aa" fontFamily="Cinzel, serif" letterSpacing="1">{s.number}</text>
            <text y={r + 16} textAnchor="middle" fontSize={compact ? 8 : 10} fill="#E8DFC8" fontFamily="Cinzel, serif" letterSpacing="1.5">
              {s.name.toUpperCase()}
            </text>
            {!compact && (
              <text y={r + 28} textAnchor="middle" fontSize="7" fill="#A7A9B2" fontFamily="EB Garamond, serif" fontStyle="italic">
                {s.meaning}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
