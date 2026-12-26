import { useEffect, useRef, useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { computeCardTilt, stepSpotlightState, type SpotlightState } from '../utils/portfolioLogic';

type ViewMode = 'spotlight' | 'suit' | 'cyberpunk';

export function PortraitReveal() {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const revealLayerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const warpRingRef = useRef<HTMLDivElement | null>(null);
  const tiltRef = useRef<HTMLDivElement | null>(null);
  const turbulenceRef = useRef<SVGFETurbulenceElement | null>(null);

  const [mode, setMode] = useState<ViewMode>('spotlight');
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);
  const [mobileRevealed, setMobileRevealed] = useState(false);

  const modeRef = useRef<ViewMode>('spotlight');
  const activeRef = useRef(false);
  const targetRef = useRef<SpotlightState>({ x: 240, y: 220, radius: 0, opacity: 0 });
  const currentRef = useRef<SpotlightState>({ x: 240, y: 220, radius: 0, opacity: 0 });
  const tiltTargetRef = useRef({ rx: 0, ry: 0 });
  const tiltCurrentRef = useRef({ rx: 0, ry: 0 });

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'cyberpunk') {
      activeRef.current = true;
      const rect = frameRef.current?.getBoundingClientRect();
      const cx = (rect?.width ?? 480) / 2;
      const cy = (rect?.height ?? 480) / 2;
      const fullR = Math.hypot(cx, cy) * 1.15;
      targetRef.current = { x: cx, y: cy, radius: fullR, opacity: 1 };
    } else if (mode === 'suit') {
      activeRef.current = false;
      targetRef.current = { ...targetRef.current, radius: 0, opacity: 0 };
      setMobileRevealed(false);
    } else if (mode === 'spotlight' && !activeRef.current) {
      targetRef.current = { ...targetRef.current, radius: 0, opacity: 0 };
    }
  }, [mode]);

  useEffect(() => {
    const media = window.matchMedia('(hover: none), (pointer: coarse)');
    const sync = () => setIsTouchDevice(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const isActive = activeRef.current || modeRef.current === 'cyberpunk';
      if (prefersReduced) {
        currentRef.current = { ...targetRef.current };
        tiltCurrentRef.current = { rx: 0, ry: 0 };
      } else {
        currentRef.current = stepSpotlightState(currentRef.current, targetRef.current, dt, isActive);
        const tDamp = 1 - Math.exp(-8 * dt);
        tiltCurrentRef.current.rx += (tiltTargetRef.current.rx - tiltCurrentRef.current.rx) * tDamp;
        tiltCurrentRef.current.ry += (tiltTargetRef.current.ry - tiltCurrentRef.current.ry) * tDamp;
      }

      const { x, y, radius, opacity } = currentRef.current;

      if (revealLayerRef.current) {
        revealLayerRef.current.style.clipPath = `circle(${Math.max(0, radius).toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
        revealLayerRef.current.style.opacity = opacity < 0.004 ? '0' : Math.min(1, opacity * 1.12).toFixed(3);
      }

      const showRing = modeRef.current !== 'cyberpunk' && radius > 4 && opacity > 0.02;
      if (ringRef.current) {
        const d = radius * 2;
        ringRef.current.style.width = `${d.toFixed(1)}px`;
        ringRef.current.style.height = `${d.toFixed(1)}px`;
        ringRef.current.style.transform = `translate3d(${(x - radius).toFixed(1)}px, ${(y - radius).toFixed(1)}px, 0)`;
        ringRef.current.style.opacity = showRing ? opacity.toFixed(3) : '0';
      }

      if (warpRingRef.current) {
        const wr = radius + 8;
        const wd = wr * 2;
        warpRingRef.current.style.width = `${wd.toFixed(1)}px`;
        warpRingRef.current.style.height = `${wd.toFixed(1)}px`;
        warpRingRef.current.style.transform = `translate3d(${(x - wr).toFixed(1)}px, ${(y - wr).toFixed(1)}px, 0) rotate(${(elapsed * 24).toFixed(1)}deg)`;
        warpRingRef.current.style.opacity = showRing ? (opacity * 0.72).toFixed(3) : '0';
      }

      if (turbulenceRef.current && showRing && !prefersReduced) {
        const fx = (0.018 + Math.sin(elapsed * 2.1) * 0.004).toFixed(4);
        const fy = (0.024 + Math.cos(elapsed * 1.7) * 0.005).toFixed(4);
        turbulenceRef.current.setAttribute('baseFrequency', `${fx} ${fy}`);
      }

      if (tiltRef.current) {
        tiltRef.current.style.transform = `perspective(1200px) rotateX(${tiltCurrentRef.current.rx.toFixed(2)}deg) rotateY(${tiltCurrentRef.current.ry.toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const getRadiusForRect = (width: number) => Math.max(96, Math.min(156, width * 0.31));

  const updatePointerTarget = (clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));

    if (modeRef.current === 'spotlight') {
      activeRef.current = true;
      targetRef.current = { x, y, radius: getRadiusForRect(rect.width), opacity: 1 };
    }

    const tilt = computeCardTilt(clientX, clientY, rect, 5.5);
    tiltTargetRef.current = { rx: tilt.rotateX, ry: tilt.rotateY };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (modeRef.current === 'suit') return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (rect && !activeRef.current && modeRef.current === 'spotlight') {
      const startX = e.clientX - rect.left;
      const startY = e.clientY - rect.top;
      currentRef.current = { x: startX, y: startY, radius: Math.max(8, currentRef.current.radius), opacity: currentRef.current.opacity };
    }
    updatePointerTarget(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && !mobileRevealed) return;
    updatePointerTarget(e.clientX, e.clientY);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    tiltTargetRef.current = { rx: 0, ry: 0 };
    if (e.pointerType === 'touch') return;
    if (modeRef.current === 'spotlight') {
      activeRef.current = false;
      targetRef.current = { ...targetRef.current, radius: 0, opacity: 0 };
    }
  };

  const handleClickToggle = () => {
    if (mode === 'suit') {
      setMode('cyberpunk');
      return;
    }
    if (mode === 'cyberpunk') {
      setMode('suit');
      return;
    }
    // In spotlight mode on touch or click, toggle full/centered spotlight reveal
    const rect = frameRef.current?.getBoundingClientRect();
    const next = !mobileRevealed;
    setMobileRevealed(next);
    if (next && rect) {
      activeRef.current = true;
      targetRef.current = {
        x: rect.width * 0.5,
        y: rect.height * 0.44,
        radius: Math.max(120, rect.width * 0.42),
        opacity: 1,
      };
    } else {
      activeRef.current = false;
      targetRef.current = { ...targetRef.current, radius: 0, opacity: 0 };
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClickToggle();
    }
  };

  return (
    <div className="flex flex-col items-center lg:items-end gap-4 w-full">
      {/* Offscreen SVG turbulence filter for subtle luminous distortion ring */}
      <svg className="sr-only" aria-hidden="true" width="0" height="0">
        <defs>
          <filter id="spotlight-warp" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0.018 0.024"
              numOctaves="2"
              seed="7"
              result="noise"
            />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="11" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Outer perspective frame */}
      <div
        ref={tiltRef}
        className="relative w-full max-w-[470px] will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Subtle ambient corner glow behind frame */}
        <div
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] opacity-65"
          style={{
            background:
              'radial-gradient(circle at 24% 20%, rgba(0, 212, 255, 0.24), transparent 52%), radial-gradient(circle at 80% 82%, rgba(139, 92, 246, 0.28), transparent 54%)',
          }}
        />

        <div
          ref={frameRef}
          role="button"
          tabIndex={0}
          aria-label="Interactive dual-identity portrait. Move cursor over the portrait or press Enter to reveal the cyberpunk anime character."
          data-testid="portrait-reveal"
          data-reveal-mode={mode}
          data-revealed={String(activeRef.current || mode === 'cyberpunk' || mobileRevealed)}
          data-cursor="reveal"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClickToggle}
          onKeyDown={handleKeyDown}
          className="group relative aspect-square w-full overflow-hidden rounded-[22px] border border-white/15 bg-[#0b0f1a] shadow-[0_32px_90px_-28px_rgba(0,0,0,0.92)] select-none touch-manipulation"
        >
          {/* Base Layer: Professional 3D Portrait in Black Suit */}
          {!primaryFailed ? (
            <img
              src={PROFILE.primaryPortrait}
              alt="Deepesh Narayan Prasad stylized 3D portrait in a black suit with glasses"
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              draggable={false}
              onError={() => setPrimaryFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0f1629] to-[#05070d] p-8 text-center">
              <span className="font-display text-2xl font-semibold text-white">{PROFILE.displayName}</span>
              <span className="mt-2 text-sm text-slate-400">Professional 3D Portrait</span>
            </div>
          )}

          {/* Reveal Layer: Cyberpunk Anime Portrait inside cursor-tracked spotlight */}
          <div
            ref={revealLayerRef}
            data-testid="portrait-reveal-layer"
            className="pointer-events-none absolute inset-0 will-change-[clip-path,opacity]"
            style={{
              clipPath: 'circle(0px at 50% 45%)',
              opacity: 0,
            }}
          >
            {!secondaryFailed ? (
              <img
                src={PROFILE.revealPortrait}
                alt="Deepesh Narayan Prasad anime cyberpunk portrait without glasses"
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                draggable={false}
                onError={() => setSecondaryFailed(true)}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#2e1065] via-[#0f172a] to-[#083344] p-8 text-center">
                <span className="font-display text-2xl font-semibold text-white">Cyberpunk Identity</span>
              </div>
            )}
          </div>

          {/* Distorted luminous aura perimeter */}
          <div
            ref={warpRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-full will-change-transform"
            style={{
              opacity: 0,
              filter: 'url(#spotlight-warp)',
              background:
                'conic-gradient(from 0deg, rgba(0,212,255,0.85), rgba(139,92,246,0.9), rgba(59,130,246,0.75), rgba(0,212,255,0.85))',
              WebkitMaskImage: 'radial-gradient(closest-side, transparent 86%, black 93%, transparent 100%)',
              maskImage: 'radial-gradient(closest-side, transparent 86%, black 93%, transparent 100%)',
            }}
          />

          {/* Crisp glowing circular spotlight border */}
          <div
            ref={ringRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-full will-change-transform"
            style={{
              opacity: 0,
              border: '2px solid rgba(125, 211, 252, 0.92)',
              boxShadow:
                '0 0 24px rgba(0, 212, 255, 0.45), 0 0 42px rgba(139, 92, 246, 0.35), inset 0 0 28px rgba(139, 92, 246, 0.22)',
            }}
          />

          {/* Subtle bottom gradient scrim for crisp caption legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
            style={{
              background: 'linear-gradient(to top, rgba(5, 7, 13, 0.86) 0%, rgba(5, 7, 13, 0.32) 55%, transparent 100%)',
            }}
          />

          {/* Clean unboxed caption along the bottom edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 pb-4 text-xs text-slate-200/90">
            <span className="font-medium tracking-wide">
              {mode === 'cyberpunk' ? 'Creative Cyberpunk Identity' : 'Professional 3D Identity'}
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              {mode === 'cyberpunk' ? <Sparkles className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>
                {mode === 'cyberpunk'
                  ? 'Pinned'
                  : mode === 'suit'
                    ? 'Locked'
                    : isTouchDevice
                      ? 'Tap to reveal'
                      : 'Hover to reveal'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Interactive segmented identity switch beneath the portrait */}
      <div
        className="panel-glass-subtle flex w-full max-w-[470px] items-center justify-between gap-1 rounded-xl p-1"
        role="group"
        aria-label="Portrait display mode"
      >
        {(
          [
            { id: 'suit', label: 'Black Suit' },
            { id: 'spotlight', label: 'Spotlight Reveal' },
            { id: 'cyberpunk', label: 'Cyberpunk' },
          ] as Array<{ id: ViewMode; label: string }>
        ).map((item) => {
          const isActive = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              aria-pressed={isActive}
              data-cursor="button"
              className={`flex-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'bg-gradient-to-r from-[#00d4ff]/20 to-[#8b5cf6]/25 text-white border border-[#00d4ff]/40'
                  : 'text-slate-400 hover:text-slate-100 border border-transparent'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
