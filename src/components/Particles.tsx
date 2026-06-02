import { useMemo } from "react";

export function Particles({ count = 40 }: { count?: number }) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 8,
        dur: 6 + Math.random() * 8,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: 0.5,
            boxShadow: `0 0 ${p.size * 4}px oklch(0.82 0.14 85 / 0.7)`,
            animation: `float-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
      <div
        className="absolute -top-1/3 left-1/2 h-[60%] w-[200%] -translate-x-1/2 opacity-[0.06]"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.92 0.16 90) 0%, transparent 60%)",
        }}
      />
    </div>
  );
}
