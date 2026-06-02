import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useMotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Persistent scissors + comb that travel down the entire page,
 * synchronized to global window scroll. Periodically perform cutting
 * motions with hair particles. At the very end, settle into the
 * barber workstation holder (rendered by FinalScene).
 *
 * Implementation: fixed-position viewport overlay. Cross-page motion
 * happens within the viewport (x/y drift + rotation) so the tools
 * never disappear between sections. The "lock into holder" effect
 * is achieved by aligning the final viewport coordinates with the
 * FinalScene holder, which is sized to sit center-bottom when in view.
 */
export function GlobalScene() {
  const { scrollYProgress } = useScroll();

  // Smooth the global scroll progress
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    mass: 0.6,
  });

  // Scissors drift path across viewport (vw / vh units)
  const sx = useTransform(smooth, [0, 0.25, 0.5, 0.75, 0.92, 1], [0, -18, 14, -10, 0, 0]);
  const sy = useTransform(smooth, [0, 0.25, 0.5, 0.75, 0.92, 1], [-2, 6, -4, 8, -6, -8]);
  const sRot = useTransform(smooth, [0, 0.5, 0.92, 1], [-8, 14, -4, 0]);
  const sScale = useTransform(smooth, [0, 0.5, 0.92, 1], [1, 0.92, 0.85, 0.8]);

  // Comb drifts on a complementary path
  const cx = useTransform(smooth, [0, 0.25, 0.5, 0.75, 0.92, 1], [0, 16, -12, 10, 0, 0]);
  const cy = useTransform(smooth, [0, 0.25, 0.5, 0.75, 0.92, 1], [10, -4, 8, -2, 4, 6]);
  const cRot = useTransform(smooth, [0, 0.5, 0.92, 1], [10, -6, 4, -8]);
  const cScale = useTransform(smooth, [0, 0.5, 0.92, 1], [1, 0.95, 0.85, 0.8]);

  // Settle-into-holder phase (last 8%)
  const lockOpacity = useTransform(smooth, [0.9, 0.95], [0, 1]);

  // Idle breathing
  const idle = useMotionValue(0);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      idle.set(Math.sin((t - start) / 1400) * 4);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [idle]);

  // Cutting motion — react to scroll deltas
  const cut = useMotionValue(0);
  const [cutting, setCutting] = useState(false);
  const lastY = useRef(0);
  const accum = useRef(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const delta = Math.abs(v - lastY.current);
    accum.current += delta;
    lastY.current = v;
    if (accum.current > 0.04 && !cutting) {
      accum.current = 0;
      doCut();
    } else if (accum.current > 0.12) {
      accum.current = 0;
    }
  });

  // Also cut periodically when idle
  useEffect(() => {
    const id = setInterval(() => {
      if (!cutting) doCut();
    }, 4200);
    return () => clearInterval(id);
  }, [cutting]);

  function doCut() {
    setCutting(true);
    let t = 0;
    const dur = 600;
    const start = performance.now();
    const animate = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      // 3 quick snips
      const v = Math.abs(Math.sin(p * Math.PI * 3)) * 22 * (1 - p * 0.4);
      cut.set(v);
      if (p < 1) requestAnimationFrame(animate);
      else {
        cut.set(0);
        setCutting(false);
      }
      t = p;
      void t;
    };
    requestAnimationFrame(animate);
  }

  const goldStops = (
    <>
      <stop offset="0%" stopColor="#f8e7a1" />
      <stop offset="30%" stopColor="#b8862f" />
      <stop offset="50%" stopColor="#fff3c2" />
      <stop offset="75%" stopColor="#8e6219" />
      <stop offset="100%" stopColor="#f4d27a" />
    </>
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[20] hidden md:block"
    >
      {/* Anchor centered in viewport; tools drift around it */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        {/* lock-shine pulse during final settle */}
        <motion.div
          style={{ opacity: lockOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/30 blur-3xl"
        />

        {/* COMB */}
        <motion.div
          style={{
            x: useTransform([cx, idle], ([a, b]) => `calc(${a as number}vw + ${(b as number) * 0.5}px)`),
            y: useTransform([cy, idle], ([a, b]) => `calc(${a as number}vh + ${b as number}px)`),
            rotate: cRot,
            scale: cScale,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <svg
            viewBox="0 0 220 70"
            width="220"
            height="70"
            className="drop-shadow-[0_24px_30px_rgba(0,0,0,0.6)]"
          >
            <defs>
              <linearGradient id="gsCombGrad" x1="0" y1="0" x2="1" y2="1">{goldStops}</linearGradient>
            </defs>
            <rect x="10" y="6" width="200" height="18" rx="4" fill="url(#gsCombGrad)" />
            <rect x="10" y="6" width="200" height="4" fill="#fff" opacity="0.3" />
            {Array.from({ length: 30 }).map((_, i) => (
              <rect
                key={i}
                x={14 + i * 6.5}
                y="22"
                width="2.2"
                height="38"
                rx="1"
                fill="url(#gsCombGrad)"
              />
            ))}
          </svg>
        </motion.div>

        {/* HAIR PARTICLES on cut */}
        <CutHair active={cutting} />

        {/* SCISSORS */}
        <motion.div
          style={{
            x: useTransform([sx, idle], ([a, b]) => `calc(${a as number}vw + ${(b as number) * 0.4}px)`),
            y: useTransform([sy, idle], ([a, b]) => `calc(${a as number}vh + ${(b as number) * 0.6}px)`),
            rotate: sRot,
            scale: sScale,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={{ rotate: [0, 3, -2, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg
              viewBox="-100 -100 200 200"
              width="300"
              height="300"
              className="drop-shadow-[0_30px_50px_rgba(0,0,0,0.75)]"
            >
              <defs>
                <linearGradient id="gsScGrad" x1="0" y1="0" x2="1" y2="1">{goldStops}</linearGradient>
                <radialGradient id="gsScrew" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0%" stopColor="#fff3c2" />
                  <stop offset="100%" stopColor="#5a3e10" />
                </radialGradient>
                <filter id="gsGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2.5" result="b" />
                  <feMerge>
                    <feMergeNode in="b" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <motion.g style={{ rotate: cut, originX: "0px", originY: "0px" }}>
                <path d="M 0 0 L 92 -8 L 96 -2 L 5 8 Z" fill="url(#gsScGrad)" filter="url(#gsGlow)" />
                <path d="M 10 -2 L 90 -7 L 92 -5 L 12 0 Z" fill="#fff" opacity="0.35" />
                <circle cx="-32" cy="22" r="22" fill="none" stroke="url(#gsScGrad)" strokeWidth="8" />
                <path d="M 0 0 L -18 14" stroke="url(#gsScGrad)" strokeWidth="6" strokeLinecap="round" />
              </motion.g>

              <motion.g style={{ rotate: useTransform(cut, (v) => -v), originX: "0px", originY: "0px" }}>
                <path d="M 0 0 L 92 8 L 96 2 L 5 -8 Z" fill="url(#gsScGrad)" filter="url(#gsGlow)" />
                <path d="M 10 2 L 90 7 L 92 5 L 12 0 Z" fill="#fff" opacity="0.35" />
                <circle cx="-32" cy="-22" r="22" fill="none" stroke="url(#gsScGrad)" strokeWidth="8" />
                <path d="M 0 0 L -18 -14" stroke="url(#gsScGrad)" strokeWidth="6" strokeLinecap="round" />
              </motion.g>

              <circle cx="0" cy="0" r="6" fill="url(#gsScrew)" stroke="#3a2a08" strokeWidth="1" />

              <motion.circle
                cx="62"
                cy="0"
                r="3"
                fill="#fff3c2"
                style={{ opacity: useTransform(cut, [0, 14, 25], [0, 1, 0]) }}
              />
            </svg>
          </motion.div>

          {/* halo */}
          <div className="pointer-events-none absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        </motion.div>
      </div>
    </div>
  );
}

function CutHair({ active }: { active: boolean }) {
  const [seed, setSeed] = useState(0);
  useEffect(() => {
    if (active) setSeed((s) => s + 1);
  }, [active]);

  if (!active) return null;
  return (
    <div key={seed} className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
      {Array.from({ length: 14 }).map((_, i) => {
        const angle = -20 + Math.random() * 40;
        const dx = -60 + Math.random() * 120;
        const fall = 120 + Math.random() * 120;
        const dur = 1.1 + Math.random() * 0.8;
        const w = 30 + Math.random() * 50;
        return (
          <span
            key={i}
            className="absolute block h-[1px] bg-gradient-to-r from-transparent via-gold/80 to-transparent"
            style={{
              width: w,
              left: dx,
              top: 0,
              transform: `rotate(${angle}deg)`,
              filter: "blur(0.4px)",
              animation: `hair-fall ${dur}s ease-in forwards`,
              // @ts-ignore custom prop
              "--fall": `${fall}px`,
            } as React.CSSProperties}
          />
        );
      })}
    </div>
  );
}
