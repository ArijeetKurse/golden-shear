import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * Bottom-of-page barber workstation. A marble counter with a premium
 * scissors holder / tool stand. The persistent GlobalScene scissors +
 * comb visually settle into this holder at scroll end.
 */
export function FinalScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const reveal = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.6, 1]);
  const shine = useTransform(scrollYProgress, [0.7, 0.95], [0, 1]);
  const lift = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section
      ref={ref}
      id="workstation"
      className="relative flex min-h-[100vh] items-center justify-center overflow-hidden px-6 py-32"
    >
      {/* ambient warm glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 70%, oklch(0.20 0.04 70 / 0.6) 0%, transparent 60%)",
        }}
      />

      <motion.div
        style={{ opacity: reveal, y: lift }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">
          The Ritual
        </p>
        <h2 className="font-display text-4xl leading-[1.05] md:text-7xl">
          <span className="text-gradient-gold italic">Crafting Confidence,</span>
          <span className="mt-2 block text-foreground/90">
            One Style At A Time.
          </span>
        </h2>

        {/* Workstation visual */}
        <div className="relative mt-20 h-[360px] w-full max-w-2xl">
          {/* marble counter */}
          <div
            className="absolute bottom-0 left-1/2 h-24 w-[120%] -translate-x-1/2 rounded-sm"
            style={{
              background:
                "linear-gradient(180deg, oklch(0.22 0.01 80) 0%, oklch(0.12 0.008 60) 100%)",
              boxShadow:
                "0 -2px 0 oklch(0.82 0.14 85 / 0.15), 0 30px 60px -20px oklch(0 0 0 / 0.7)",
            }}
          >
            {/* marble veins */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(115deg, transparent 40%, oklch(0.82 0.14 85 / 0.3) 50%, transparent 60%), linear-gradient(75deg, transparent 30%, oklch(0.92 0.16 90 / 0.15) 50%, transparent 70%)",
                backgroundSize: "300px 100%, 220px 100%",
              }}
            />
            {/* gold edge */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
          </div>

          {/* Holder / tool stand */}
          <svg
            viewBox="0 0 400 320"
            className="absolute left-1/2 bottom-12 h-[320px] w-[400px] -translate-x-1/2"
          >
            <defs>
              <linearGradient id="standGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f4d27a" />
                <stop offset="40%" stopColor="#b8862f" />
                <stop offset="70%" stopColor="#8e6219" />
                <stop offset="100%" stopColor="#3a2a08" />
              </linearGradient>
              <linearGradient id="standInner" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a0a0a" />
                <stop offset="100%" stopColor="#1a1a1a" />
              </linearGradient>
              <radialGradient id="standGlow" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fff3c2" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#fff3c2" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* base */}
            <ellipse cx="200" cy="290" rx="140" ry="14" fill="#000" opacity="0.6" />
            <rect x="80" y="240" width="240" height="40" rx="6" fill="url(#standGrad)" />
            <rect x="80" y="240" width="240" height="6" fill="#fff" opacity="0.25" />

            {/* column */}
            <rect x="170" y="120" width="60" height="130" fill="url(#standGrad)" />
            <rect x="170" y="120" width="60" height="6" fill="#fff" opacity="0.3" />

            {/* tool cylinder (the holder) */}
            <ellipse cx="200" cy="120" rx="70" ry="14" fill="url(#standInner)" stroke="url(#standGrad)" strokeWidth="3" />
            <path
              d="M 130 120 L 130 60 Q 130 40 200 40 Q 270 40 270 60 L 270 120"
              fill="url(#standInner)"
              stroke="url(#standGrad)"
              strokeWidth="3"
            />
            <ellipse cx="200" cy="60" rx="70" ry="14" fill="none" stroke="url(#standGrad)" strokeWidth="3" />

            {/* engraved BB monogram */}
            <text
              x="200"
              y="200"
              textAnchor="middle"
              fontFamily="serif"
              fontSize="32"
              fill="url(#standGrad)"
              opacity="0.7"
              fontStyle="italic"
            >
              BB
            </text>

            {/* shine sweep */}
            <motion.rect
              x="80"
              y="40"
              width="40"
              height="250"
              fill="url(#standGlow)"
              style={{
                opacity: shine,
                x: useTransform(shine, [0, 1], [60, 220]),
              }}
            />
          </svg>

          {/* glow under holder where tools settle */}
          <motion.div
            style={{ opacity: shine }}
            className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/30 blur-3xl"
          />
        </div>

        <p className="mt-14 max-w-md text-sm text-muted-foreground">
          Every cut, a quiet ceremony. Every gentleman, a masterpiece in motion.
        </p>
        <p className="mt-6 text-[10px] uppercase tracking-[0.5em] text-gold/70">
          BIG BOY SALON · Aurangabad
        </p>
      </motion.div>
    </section>
  );
}
