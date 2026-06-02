import { useMemo } from "react";

/**
 * Fixed full-viewport ambient layer: floating gold particles,
 * soft light streaks and a luxury radial glow. Lives behind all content.
 */
export function GlobalBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 55 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 10,
        dur: 8 + Math.random() * 10,
      })),
    [],
  );

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* base radial */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 20%, oklch(0.13 0.01 80) 0%, oklch(0.05 0.003 60) 70%)",
        }}
      />

      {/* roaming glow blobs (parallax-feel) */}
      <div
        className="absolute -left-32 top-1/4 h-[60vmin] w-[60vmin] rounded-full opacity-[0.10] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.92 0.16 90) 0%, transparent 70%)",
          animation: "float-particle 22s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -right-32 bottom-0 h-[70vmin] w-[70vmin] rounded-full opacity-[0.08] blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.82 0.14 85) 0%, transparent 70%)",
          animation: "float-particle 28s ease-in-out 4s infinite",
        }}
      />

      {/* light streaks */}
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute h-px w-1/3 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
          style={{
            top: `${15 + i * 22}%`,
            animation: `light-streak ${10 + i * 2}s ease-in-out ${i * 2.5}s infinite`,
          }}
        />
      ))}

      {/* particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: 0.45,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.82 0.14 85 / 0.7)`,
            animation: `float-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}

      {/* film grain */}
      <div
        className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
    </div>
  );
}
