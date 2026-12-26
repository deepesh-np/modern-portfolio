import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'link' | 'button' | 'project' | 'reveal';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) {
      document.documentElement.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const pointer = { x: -100, y: -100, visible: false };
    const ring = { x: -100, y: -100, size: 32, targetSize: 32 };
    let variant: CursorVariant = 'default';
    let rafId = 0;
    let lastTime = performance.now();

    const applyVariantStyles = (nextVariant: CursorVariant) => {
      if (variant === nextVariant) return;
      variant = nextVariant;
      const ringEl = ringRef.current;
      const labelEl = labelRef.current;
      if (!ringEl || !labelEl) return;

      if (variant === 'project') {
        ring.targetSize = 72;
        ringEl.style.borderColor = 'rgba(0, 212, 255, 0.9)';
        ringEl.style.backgroundColor = 'rgba(11, 15, 26, 0.78)';
        labelEl.textContent = 'View';
        labelEl.style.opacity = '1';
      } else if (variant === 'button') {
        ring.targetSize = 52;
        ringEl.style.borderColor = 'rgba(139, 92, 246, 0.88)';
        ringEl.style.backgroundColor = 'rgba(139, 92, 246, 0.12)';
        labelEl.style.opacity = '0';
      } else if (variant === 'link') {
        ring.targetSize = 44;
        ringEl.style.borderColor = 'rgba(0, 212, 255, 0.82)';
        ringEl.style.backgroundColor = 'rgba(0, 212, 255, 0.08)';
        labelEl.style.opacity = '0';
      } else if (variant === 'reveal') {
        ring.targetSize = 42;
        ringEl.style.borderColor = 'rgba(125, 211, 252, 0.75)';
        ringEl.style.backgroundColor = 'transparent';
        labelEl.style.opacity = '0';
      } else {
        ring.targetSize = 32;
        ringEl.style.borderColor = 'rgba(0, 212, 255, 0.55)';
        ringEl.style.backgroundColor = 'transparent';
        labelEl.style.opacity = '0';
      }
    };

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      const explicit = target.closest('[data-cursor]')?.getAttribute('data-cursor') as CursorVariant | null;
      if (explicit) return explicit;
      if (target.closest('button, [role="button"], input, textarea, select')) return 'button';
      if (target.closest('a')) return 'link';
      return 'default';
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!pointer.visible) {
        pointer.visible = true;
        ring.x = e.clientX;
        ring.y = e.clientY;
      }
      applyVariantStyles(resolveVariant(e.target));
    };

    const onLeave = () => {
      pointer.visible = false;
    };

    const onDown = () => {
      if (ringRef.current) {
        ringRef.current.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.45)';
      }
    };

    const onUp = () => {
      if (ringRef.current) {
        ringRef.current.style.boxShadow = '0 0 14px rgba(139, 92, 246, 0.2)';
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const followFactor = 1 - Math.exp(-13.5 * dt);
      ring.x += (pointer.x - ring.x) * followFactor;
      ring.y += (pointer.y - ring.y) * followFactor;
      ring.size += (ring.targetSize - ring.size) * (1 - Math.exp(-14 * dt));

      const dotEl = dotRef.current;
      const ringEl = ringRef.current;

      if (dotEl) {
        dotEl.style.opacity = pointer.visible && variant !== 'project' ? '1' : '0';
        dotEl.style.transform = `translate3d(${pointer.x - 3}px, ${pointer.y - 3}px, 0)`;
      }

      if (ringEl) {
        ringEl.style.opacity = pointer.visible ? '1' : '0';
        ringEl.style.width = `${ring.size.toFixed(1)}px`;
        ringEl.style.height = `${ring.size.toFixed(1)}px`;
        ringEl.style.transform = `translate3d(${(ring.x - ring.size / 2).toFixed(1)}px, ${(ring.y - ring.size / 2).toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[border-color,background-color] duration-150 will-change-transform"
        style={{
          width: 32,
          height: 32,
          opacity: 0,
          borderColor: 'rgba(0, 212, 255, 0.55)',
          boxShadow: '0 0 14px rgba(139, 92, 246, 0.2)',
        }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-medium tracking-wider text-cyan-200 transition-opacity duration-150"
          style={{ opacity: 0 }}
        >
          View
        </span>
      </div>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#00d4ff] will-change-transform"
        style={{
          opacity: 0,
          boxShadow: '0 0 8px rgba(0, 212, 255, 0.9)',
        }}
      />
    </div>
  );
}
