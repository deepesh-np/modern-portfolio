import type { ProjectItem } from '../data/portfolio';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
  accent: ProjectItem['accent'];
}

const ACCENT_HEX: Record<ProjectItem['accent'], { primary: string; secondary: string }> = {
  cyan: { primary: '#00d4ff', secondary: '#3b82f6' },
  purple: { primary: '#a78bfa', secondary: '#00d4ff' },
  blue: { primary: '#60a5fa', secondary: '#8b5cf6' },
};

export function ProjectPreview({ type, accent }: ProjectPreviewProps) {
  const { primary, secondary } = ACCENT_HEX[accent];

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#070b14]"
      aria-hidden="true"
    >
      {/* Subtle architectural background grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          background: `radial-gradient(circle at 28% 22%, ${primary}28, transparent 55%), radial-gradient(circle at 82% 80%, ${secondary}26, transparent 52%)`,
        }}
      />

      <svg
        viewBox="0 0 320 200"
        className="relative h-full w-full p-3 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        fill="none"
      >
        {type === 'copyforge' && (
          <g>
            {/* Dual-LLM fallback pipeline */}
            <rect x="20" y="72" width="66" height="54" rx="8" fill="#0f172a" stroke={primary} strokeOpacity="0.65" />
            <text x="53" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="JetBrains Mono">Batch</text>
            <text x="53" y="109" textAnchor="middle" fill={primary} fontSize="8" fontFamily="JetBrains Mono">100+ SKUs</text>

            <path d="M86 99 H118 M118 99 L126 56 H142 M118 99 L126 142 H142" stroke={primary} strokeOpacity="0.6" strokeWidth="1.5" />

            <rect x="142" y="34" width="84" height="44" rx="8" fill="#131c31" stroke="#a78bfa" strokeOpacity="0.8" />
            <text x="184" y="54" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="JetBrains Mono">LLaMA 3.3</text>
            <text x="184" y="67" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="JetBrains Mono">70B Primary</text>

            <rect x="142" y="120" width="84" height="44" rx="8" fill="#0f172a" stroke="#00d4ff" strokeOpacity="0.65" />
            <text x="184" y="140" textAnchor="middle" fill="#f8fafc" fontSize="9" fontFamily="JetBrains Mono">LLaMA 4</text>
            <text x="184" y="153" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono">Scout Fallback</text>

            <path d="M226 56 H244 V99 H254 M226 142 H244 V99" stroke={secondary} strokeOpacity="0.6" strokeWidth="1.5" />

            <rect x="254" y="68" width="48" height="62" rx="8" fill="#0f172a" stroke={primary} strokeOpacity="0.7" />
            <text x="278" y="96" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontFamily="JetBrains Mono">99.8%</text>
            <text x="278" y="109" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">&lt;12s</text>
          </g>
        )}

        {type === 'parkiq' && (
          <g>
            {/* Parking slot reservation grid with atomic lock */}
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => {
                const x = 36 + col * 64;
                const y = 34 + row * 72;
                const occupied = (col === 0 && row === 0) || (col === 2 && row === 1) || (col === 3 && row === 0);
                const selected = col === 1 && row === 0;
                return (
                  <g key={`${col}-${row}`}>
                    <rect
                      x={x}
                      y={y}
                      width="52"
                      height="56"
                      rx="6"
                      fill={selected ? '#00d4ff24' : occupied ? '#1e293b99' : '#0f172a'}
                      stroke={selected ? '#00d4ff' : occupied ? '#475569' : '#334155'}
                      strokeWidth={selected ? 1.8 : 1}
                    />
                    <text x={x + 26} y={y + 24} textAnchor="middle" fill={selected ? '#7dd3fc' : '#94a3b8'} fontSize="9" fontFamily="JetBrains Mono">
                      {row === 0 ? 'A' : 'B'}{col + 1}
                    </text>
                    <text x={x + 26} y={y + 40} textAnchor="middle" fill={selected ? '#00d4ff' : occupied ? '#a78bfa' : '#64748b'} fontSize="7" fontFamily="JetBrains Mono">
                      {selected ? 'LOCKED' : occupied ? 'BUSY' : 'OPEN'}
                    </text>
                  </g>
                );
              })
            )}
            <rect x="76" y="168" width="168" height="18" rx="4" fill="#0f172a" stroke="#00d4ff" strokeOpacity="0.4" />
            <text x="160" y="180" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono">
              Atomic Lock · HMAC Verified
            </text>
          </g>
        )}

        {type === 'videocall' && (
          <g>
            {/* WebRTC Mesh Topology */}
            {[
              { x: 160, y: 40, label: 'Peer 1' },
              { x: 64, y: 100, label: 'Peer 2' },
              { x: 256, y: 100, label: 'Peer 3' },
              { x: 112, y: 162, label: 'Peer 4' },
              { x: 208, y: 162, label: 'Peer 5' },
            ].map((node, i, arr) => (
              <g key={node.label}>
                {arr.slice(i + 1).map((target) => (
                  <line
                    key={`${node.label}-${target.label}`}
                    x1={node.x}
                    y1={node.y}
                    x2={target.x}
                    y2={target.y}
                    stroke={i === 0 ? primary : secondary}
                    strokeOpacity="0.36"
                    strokeWidth="1.2"
                  />
                ))}
              </g>
            ))}
            {[
              { x: 160, y: 40, label: 'HOST' },
              { x: 64, y: 100, label: 'P2' },
              { x: 256, y: 100, label: 'P3' },
              { x: 112, y: 162, label: 'P4' },
              { x: 208, y: 162, label: 'P5' },
            ].map((node, i) => (
              <g key={node.label}>
                <circle cx={node.x} cy={node.y} r={i === 0 ? 18 : 14} fill="#0f172a" stroke={i === 0 ? '#00d4ff' : '#8b5cf6'} strokeWidth="1.5" />
                <text x={node.x} y={node.y + 3} textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">
                  {node.label}
                </text>
              </g>
            ))}
            <text x="160" y="106" textAnchor="middle" fill="#7dd3fc" fontSize="8" fontFamily="JetBrains Mono">
              &lt;180ms WebRTC
            </text>
          </g>
        )}

        {type === 'amiap' && (
          <g>
            {/* Prescription scan to geospatial map */}
            <rect x="24" y="34" width="102" height="130" rx="8" fill="#0f172a" stroke={primary} strokeOpacity="0.6" />
            <line x1="36" y1="58" x2="98" y2="58" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="36" y1="74" x2="110" y2="74" stroke="#64748b" strokeOpacity="0.45" strokeWidth="2" />
            <line x1="36" y1="90" x2="88" y2="90" stroke="#64748b" strokeOpacity="0.45" strokeWidth="2" />
            <rect x="34" y="114" width="82" height="36" rx="5" fill="#00d4ff1c" stroke="#00d4ff" strokeOpacity="0.55" />
            <text x="75" y="130" textAnchor="middle" fill="#e0f2fe" fontSize="8" fontFamily="JetBrains Mono">Vision OCR</text>
            <text x="75" y="142" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="JetBrains Mono">Generic Match</text>

            <path d="M128 99 H162" stroke={primary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />

            <circle cx="230" cy="99" r="56" fill="#0f172a" stroke="#8b5cf6" strokeOpacity="0.35" />
            <circle cx="230" cy="99" r="36" fill="none" stroke="#00d4ff" strokeOpacity="0.35" strokeDasharray="4 4" />
            <circle cx="230" cy="99" r="7" fill="#00d4ff" />
            <circle cx="206" cy="78" r="4.5" fill="#a78bfa" />
            <circle cx="258" cy="86" r="4.5" fill="#a78bfa" />
            <circle cx="242" cy="128" r="4.5" fill="#38bdf8" />
            <text x="230" y="172" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono">
              2dsphere Pharmacy Radius
            </text>
          </g>
        )}

        {type === 'quizzy' && (
          <g>
            {/* Adaptive spaced repetition quiz engine */}
            <rect x="28" y="34" width="264" height="132" rx="10" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.45" />
            <rect x="44" y="50" width="90" height="8" rx="4" fill="#a78bfa" fillOpacity="0.65" />
            <rect x="44" y="68" width="224" height="6" rx="3" fill="#475569" fillOpacity="0.6" />
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x="44"
                y={88 + i * 24}
                width={i === 1 ? 230 : 210}
                height="16"
                rx="5"
                fill={i === 1 ? '#00d4ff24' : '#1e293b88'}
                stroke={i === 1 ? '#00d4ff' : '#334155'}
              />
            ))}
            <text x="266" y="57" textAnchor="end" fill="#c4b5fd" fontSize="8" fontFamily="JetBrains Mono">
              DeepSeek-R1
            </text>
          </g>
        )}

        {type === 'blograg' && (
          <g>
            {/* Vector embedding clusters + query line */}
            <line x1="60" y1="100" x2="176" y2="66" stroke={primary} strokeOpacity="0.65" strokeWidth="1.4" />
            <line x1="60" y1="100" x2="210" y2="112" stroke={primary} strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="60" y1="100" x2="162" y2="144" stroke={secondary} strokeOpacity="0.4" strokeWidth="1.2" />
            <rect x="24" y="82" width="68" height="36" rx="7" fill="#131c31" stroke="#00d4ff" strokeOpacity="0.7" />
            <text x="58" y="103" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">Query</text>
            {[
              [176, 66], [198, 54], [224, 72], [210, 112], [240, 108], [258, 128], [162, 144], [188, 152],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={idx < 3 ? 6 : 4.5} fill={idx === 0 ? '#00d4ff' : '#8b5cf6'} fillOpacity={idx === 0 ? 1 : 0.65} />
            ))}
            <text x="218" y="176" textAnchor="middle" fill="#94a3b8" fontSize="8" fontFamily="JetBrains Mono">
              FAISS Vector Index · &lt;100ms
            </text>
          </g>
        )}

        {type === 'zerodha' && (
          <g>
            {/* Financial chart candlestick & trendline */}
            <path d="M28 148 L74 128 L112 138 L158 88 L206 102 L248 64 L292 48" stroke={primary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 148 L74 128 L112 138 L158 88 L206 102 L248 64 L292 48 V168 H28 Z" fill="url(#zerodhaFill)" opacity="0.28" />
            <defs>
              <linearGradient id="zerodhaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={primary} />
                <stop offset="100%" stopColor="#05070d" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[54, 96, 138, 180, 222, 264].map((x, idx) => {
              const h = [28, 36, 22, 42, 30, 46][idx];
              const y = 152 - h - idx * 10;
              return <rect key={x} x={x} y={Math.max(36, y)} width="8" height={h} rx="2" fill={idx % 2 === 0 ? '#00d4ff' : '#8b5cf6'} fillOpacity="0.6" />;
            })}
          </g>
        )}

        {type === 'wanderlust' && (
          <g>
            {/* Curved map pins & travel route */}
            <path d="M48 142 C96 42, 188 168, 270 58" stroke="#60a5fa" strokeWidth="2" strokeDasharray="5 5" strokeOpacity="0.7" />
            <circle cx="48" cy="142" r="9" fill="#0f172a" stroke="#00d4ff" strokeWidth="2" />
            <circle cx="158" cy="108" r="7" fill="#0f172a" stroke="#8b5cf6" strokeWidth="2" />
            <circle cx="270" cy="58" r="10" fill="#00d4ff24" stroke="#00d4ff" strokeWidth="2" />
            <circle cx="270" cy="58" r="3.5" fill="#00d4ff" />
            <rect x="34" y="34" width="106" height="36" rx="7" fill="#0f172a" stroke="#334155" />
            <text x="87" y="50" textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">MVC + Cloudinary</text>
            <text x="87" y="61" textAnchor="middle" fill="#7dd3fc" fontSize="7" fontFamily="JetBrains Mono">Map Discovery</text>
          </g>
        )}

        {type === 'dsa' && (
          <g>
            {/* Binary tree & DP graph structure */}
            <line x1="160" y1="42" x2="96" y2="96" stroke={primary} strokeOpacity="0.55" />
            <line x1="160" y1="42" x2="224" y2="96" stroke={primary} strokeOpacity="0.55" />
            <line x1="96" y1="96" x2="60" y2="152" stroke={secondary} strokeOpacity="0.5" />
            <line x1="96" y1="96" x2="132" y2="152" stroke={secondary} strokeOpacity="0.5" />
            <line x1="224" y1="96" x2="188" y2="152" stroke={secondary} strokeOpacity="0.5" />
            <line x1="224" y1="96" x2="260" y2="152" stroke={secondary} strokeOpacity="0.5" />
            {[
              [160, 42, 'DP'],
              [96, 96, 'BFS'],
              [224, 96, 'DFS'],
              [60, 152, 'O(n)'],
              [132, 152, 'BS'],
              [188, 152, 'DAG'],
              [260, 152, 'Heap'],
            ].map(([cx, cy, label]) => (
              <g key={String(label)}>
                <circle cx={Number(cx)} cy={Number(cy)} r="17" fill="#0f172a" stroke="#a78bfa" strokeOpacity="0.78" />
                <text x={Number(cx)} y={Number(cy) + 3} textAnchor="middle" fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono">
                  {label}
                </text>
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
