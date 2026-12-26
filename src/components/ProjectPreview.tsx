import type { ProjectItem } from '../data/portfolio';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
  accent: ProjectItem['accent'];
}

const PLATE_PALETTE: Record<ProjectItem['accent'], { primary: string; secondary: string }> = {
  cyan: { primary: '#d29c59', secondary: '#76b3a3' },
  purple: { primary: '#e0b878', secondary: '#8fc1b3' },
  blue: { primary: '#c9a671', secondary: '#79a89d' },
};

export function ProjectPreview({ type, accent }: ProjectPreviewProps) {
  const { primary, secondary } = PLATE_PALETTE[accent];

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#154239]/20 bg-[#102622]"
      aria-hidden="true"
    >
      {/* Subtle architectural drafting grid */}
      <div
        className="absolute inset-0 opacity-22"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(244,241,234,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        className="absolute inset-0 opacity-65 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          background: `radial-gradient(circle at 26% 22%, ${primary}22, transparent 58%), radial-gradient(circle at 82% 84%, ${secondary}20, transparent 54%)`,
        }}
      />

      <svg
        viewBox="0 0 320 200"
        className="relative h-full w-full p-3 transition-transform duration-300 ease-out group-hover:scale-[1.035]"
        fill="none"
      >
        {type === 'copyforge' && (
          <g>
            <rect x="20" y="72" width="66" height="54" rx="4" fill="#163630" stroke={primary} strokeOpacity="0.8" />
            <text x="53" y="96" textAnchor="middle" fill="#faf8f4" fontSize="9" fontFamily="JetBrains Mono">Batch</text>
            <text x="53" y="109" textAnchor="middle" fill={primary} fontSize="8" fontFamily="JetBrains Mono">100+ SKUs</text>

            <path d="M86 99 H118 M118 99 L126 56 H142 M118 99 L126 142 H142" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.4" />

            <rect x="142" y="34" width="84" height="44" rx="4" fill="#193d36" stroke={primary} strokeOpacity="0.9" />
            <text x="184" y="54" textAnchor="middle" fill="#faf8f4" fontSize="9" fontFamily="JetBrains Mono">LLaMA 3.3</text>
            <text x="184" y="67" textAnchor="middle" fill="#ebd2ad" fontSize="8" fontFamily="JetBrains Mono">70B Primary</text>

            <rect x="142" y="120" width="84" height="44" rx="4" fill="#163630" stroke={secondary} strokeOpacity="0.75" />
            <text x="184" y="140" textAnchor="middle" fill="#faf8f4" fontSize="9" fontFamily="JetBrains Mono">LLaMA 4</text>
            <text x="184" y="153" textAnchor="middle" fill="#b7dcd1" fontSize="8" fontFamily="JetBrains Mono">Scout Fallback</text>

            <path d="M226 56 H244 V99 H254 M226 142 H244 V99" stroke="#f4f1ea" strokeOpacity="0.45" strokeWidth="1.4" />

            <rect x="254" y="68" width="48" height="62" rx="4" fill="#163630" stroke={primary} strokeOpacity="0.78" />
            <text x="278" y="96" textAnchor="middle" fill="#faf8f4" fontSize="9" fontFamily="JetBrains Mono">99.8%</text>
            <text x="278" y="109" textAnchor="middle" fill="#d7cbb8" fontSize="8" fontFamily="JetBrains Mono">&lt;12s</text>
          </g>
        )}

        {type === 'parkiq' && (
          <g>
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
                      rx="3"
                      fill={selected ? '#d29c5933' : occupied ? '#1a3d36' : '#132e29'}
                      stroke={selected ? primary : occupied ? '#76b3a366' : '#f4f1ea28'}
                      strokeWidth={selected ? 1.8 : 1}
                    />
                    <text x={x + 26} y={y + 24} textAnchor="middle" fill={selected ? '#faf8f4' : '#d8d2c6'} fontSize="9" fontFamily="JetBrains Mono">
                      {row === 0 ? 'A' : 'B'}{col + 1}
                    </text>
                    <text x={x + 26} y={y + 40} textAnchor="middle" fill={selected ? primary : occupied ? secondary : '#98a6a1'} fontSize="7" fontFamily="JetBrains Mono">
                      {selected ? 'LOCKED' : occupied ? 'BUSY' : 'OPEN'}
                    </text>
                  </g>
                );
              })
            )}
            <rect x="76" y="168" width="168" height="18" rx="3" fill="#132e29" stroke={primary} strokeOpacity="0.45" />
            <text x="160" y="180" textAnchor="middle" fill="#ede7da" fontSize="8" fontFamily="JetBrains Mono">
              Atomic Lock · HMAC Verified
            </text>
          </g>
        )}

        {type === 'videocall' && (
          <g>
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
                    stroke={i === 0 ? primary : '#f4f1ea'}
                    strokeOpacity={i === 0 ? 0.5 : 0.25}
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
                <circle cx={node.x} cy={node.y} r={i === 0 ? 18 : 14} fill="#14352f" stroke={i === 0 ? primary : secondary} strokeWidth="1.5" />
                <text x={node.x} y={node.y + 3} textAnchor="middle" fill="#faf8f4" fontSize="8" fontFamily="JetBrains Mono">
                  {node.label}
                </text>
              </g>
            ))}
            <text x="160" y="106" textAnchor="middle" fill="#ebd2ad" fontSize="8" fontFamily="JetBrains Mono">
              &lt;180ms WebRTC
            </text>
          </g>
        )}

        {type === 'amiap' && (
          <g>
            <rect x="24" y="34" width="102" height="130" rx="4" fill="#14352f" stroke={primary} strokeOpacity="0.6" />
            <line x1="36" y1="58" x2="98" y2="58" stroke="#f4f1ea" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="36" y1="74" x2="110" y2="74" stroke="#f4f1ea" strokeOpacity="0.32" strokeWidth="2" />
            <line x1="36" y1="90" x2="88" y2="90" stroke="#f4f1ea" strokeOpacity="0.32" strokeWidth="2" />
            <rect x="34" y="114" width="82" height="36" rx="3" fill="#d29c5924" stroke={primary} strokeOpacity="0.65" />
            <text x="75" y="130" textAnchor="middle" fill="#faf8f4" fontSize="8" fontFamily="JetBrains Mono">Vision OCR</text>
            <text x="75" y="142" textAnchor="middle" fill="#ebd2ad" fontSize="7" fontFamily="JetBrains Mono">Generic Match</text>

            <path d="M128 99 H162" stroke={primary} strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="3 3" />

            <circle cx="230" cy="99" r="56" fill="#14352f" stroke={secondary} strokeOpacity="0.45" />
            <circle cx="230" cy="99" r="36" fill="none" stroke={primary} strokeOpacity="0.4" strokeDasharray="4 4" />
            <circle cx="230" cy="99" r="7" fill={primary} />
            <circle cx="206" cy="78" r="4.5" fill="#faf8f4" />
            <circle cx="258" cy="86" r="4.5" fill="#faf8f4" />
            <circle cx="242" cy="128" r="4.5" fill={secondary} />
            <text x="230" y="172" textAnchor="middle" fill="#ede7da" fontSize="8" fontFamily="JetBrains Mono">
              2dsphere Pharmacy Radius
            </text>
          </g>
        )}

        {type === 'quizzy' && (
          <g>
            <rect x="28" y="34" width="264" height="132" rx="4" fill="#14352f" stroke={primary} strokeOpacity="0.5" />
            <rect x="44" y="50" width="90" height="8" rx="2" fill={primary} fillOpacity="0.85" />
            <rect x="44" y="68" width="224" height="6" rx="2" fill="#f4f1ea" fillOpacity="0.28" />
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x="44"
                y={88 + i * 24}
                width={i === 1 ? 230 : 210}
                height="16"
                rx="3"
                fill={i === 1 ? '#d29c5928' : '#1b413a'}
                stroke={i === 1 ? primary : '#f4f1ea26'}
              />
            ))}
            <text x="266" y="57" textAnchor="end" fill="#ebd2ad" fontSize="8" fontFamily="JetBrains Mono">
              DeepSeek-R1
            </text>
          </g>
        )}

        {type === 'blograg' && (
          <g>
            <line x1="60" y1="100" x2="176" y2="66" stroke={primary} strokeOpacity="0.72" strokeWidth="1.4" />
            <line x1="60" y1="100" x2="210" y2="112" stroke={primary} strokeOpacity="0.5" strokeWidth="1.2" />
            <line x1="60" y1="100" x2="162" y2="144" stroke={secondary} strokeOpacity="0.45" strokeWidth="1.2" />
            <rect x="24" y="82" width="68" height="36" rx="3" fill="#193d36" stroke={primary} strokeOpacity="0.8" />
            <text x="58" y="103" textAnchor="middle" fill="#faf8f4" fontSize="8" fontFamily="JetBrains Mono">Query</text>
            {[
              [176, 66], [198, 54], [224, 72], [210, 112], [240, 108], [258, 128], [162, 144], [188, 152],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r={idx < 3 ? 6 : 4.5} fill={idx === 0 ? primary : secondary} fillOpacity={idx === 0 ? 1 : 0.72} />
            ))}
            <text x="218" y="176" textAnchor="middle" fill="#ede7da" fontSize="8" fontFamily="JetBrains Mono">
              FAISS Vector Index · &lt;100ms
            </text>
          </g>
        )}

        {type === 'zerodha' && (
          <g>
            <path d="M28 148 L74 128 L112 138 L158 88 L206 102 L248 64 L292 48" stroke={primary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 148 L74 128 L112 138 L158 88 L206 102 L248 64 L292 48 V168 H28 Z" fill="url(#zerodhaBrassFill)" opacity="0.26" />
            <defs>
              <linearGradient id="zerodhaBrassFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={primary} />
                <stop offset="100%" stopColor="#102622" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[54, 96, 138, 180, 222, 264].map((x, idx) => {
              const h = [28, 36, 22, 42, 30, 46][idx];
              const y = 152 - h - idx * 10;
              return <rect key={x} x={x} y={Math.max(36, y)} width="8" height={h} rx="1.5" fill={idx % 2 === 0 ? primary : secondary} fillOpacity="0.68" />;
            })}
          </g>
        )}

        {type === 'wanderlust' && (
          <g>
            <path d="M48 142 C96 42, 188 168, 270 58" stroke="#f4f1ea" strokeWidth="1.8" strokeDasharray="5 5" strokeOpacity="0.55" />
            <circle cx="48" cy="142" r="9" fill="#14352f" stroke={primary} strokeWidth="2" />
            <circle cx="158" cy="108" r="7" fill="#14352f" stroke={secondary} strokeWidth="2" />
            <circle cx="270" cy="58" r="10" fill="#d29c5928" stroke={primary} strokeWidth="2" />
            <circle cx="270" cy="58" r="3.5" fill={primary} />
            <rect x="34" y="34" width="106" height="36" rx="3" fill="#14352f" stroke="#f4f1ea30" />
            <text x="87" y="50" textAnchor="middle" fill="#faf8f4" fontSize="8" fontFamily="JetBrains Mono">MVC + Cloudinary</text>
            <text x="87" y="61" textAnchor="middle" fill="#ebd2ad" fontSize="7" fontFamily="JetBrains Mono">Map Discovery</text>
          </g>
        )}

        {type === 'dsa' && (
          <g>
            <line x1="160" y1="42" x2="96" y2="96" stroke="#f4f1ea" strokeOpacity="0.4" />
            <line x1="160" y1="42" x2="224" y2="96" stroke="#f4f1ea" strokeOpacity="0.4" />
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
                <circle cx={Number(cx)} cy={Number(cy)} r="17" fill="#14352f" stroke={primary} strokeOpacity="0.82" />
                <text x={Number(cx)} y={Number(cy) + 3} textAnchor="middle" fill="#faf8f4" fontSize="8" fontFamily="JetBrains Mono">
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
