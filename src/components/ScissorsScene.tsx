import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

/**
 * Cinematic SVG-based metallic scissors + comb.
 * Performs cutting motion + comb glide synchronized to scroll.
 */
export function ScissorsScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scissorY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 600]), {
    stiffness: 80,
    damping: 20,
  });
  const scissorRot = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const cut = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0, 25, 0, 25]);
  const combX = useSpring(useTransform(scrollYProgress, [0, 1], [-40, 220]), {
    stiffness: 60,
    damping: 18,
  });
  const combY = useTransform(scrollYProgress, [0, 1], [40, 400]);
  const hairOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 1, 0]);
  const hairY = useTransform(scrollYProgress, [0, 1], [0, 500]);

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
    <div ref={ref} className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {/* hair strand particles that "fall" when cut */}
      <motion.div
        style={{ opacity: hairOpacity, y: hairY }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="absolute block h-[1px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"
            style={{
              width: 60 + Math.random() * 80,
              left: -150 + i * 18,
              top: -10 + Math.sin(i) * 30,
              transform: `rotate(${-20 + i * 3}deg)`,
              filter: "blur(0.4px)",
            }}
          />
        ))}
      </motion.div>

      {/* comb */}
      <motion.svg
        viewBox="0 0 200 60"
        width="180"
        height="54"
        style={{ x: combX, y: combY, rotate: -8 }}
        className="absolute drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
      >
        <defs>
          <linearGradient id="combGrad" x1="0" y1="0" x2="1" y2="1">{goldStops}</linearGradient>
        </defs>
        <rect x="10" y="6" width="180" height="18" rx="4" fill="url(#combGrad)" />
        {Array.from({ length: 28 }).map((_, i) => (
          <rect key={i} x={14 + i * 6.3} y="22" width="2" height="32" rx="1" fill="url(#combGrad)" />
        ))}
      </motion.svg>

      {/* scissors */}
      <motion.div
        style={{ y: scissorY, rotate: scissorRot }}
        className="relative"
      >
        <motion.div
          animate={{ rotate: [0, 4, -2, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="will-change-transform"
        >
          <svg
            viewBox="-100 -100 200 200"
            width="320"
            height="320"
            className="drop-shadow-[0_30px_50px_rgba(0,0,0,0.7)]"
          >
            <defs>
              <linearGradient id="scGrad" x1="0" y1="0" x2="1" y2="1">{goldStops}</linearGradient>
              <radialGradient id="screw" cx="0.5" cy="0.5" r="0.5">
                <stop offset="0%" stopColor="#fff3c2" />
                <stop offset="100%" stopColor="#5a3e10" />
              </radialGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge>
                  <feMergeNode in="b" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* top blade — pivots open/close */}
            <motion.g style={{ rotate: cut, originX: "0px", originY: "0px" }}>
              {/* blade */}
              <path
                d="M 0 0 L 90 -8 L 95 -2 L 5 8 Z"
                fill="url(#scGrad)"
                filter="url(#glow)"
              />
              {/* handle ring */}
              <circle cx="-32" cy="22" r="22" fill="none" stroke="url(#scGrad)" strokeWidth="8" />
              {/* connector */}
              <path d="M 0 0 L -18 14" stroke="url(#scGrad)" strokeWidth="6" strokeLinecap="round" />
            </motion.g>

            {/* bottom blade — counter-rotates */}
            <motion.g style={{ rotate: useTransform(cut, (v) => -v), originX: "0px", originY: "0px" }}>
              <path
                d="M 0 0 L 90 8 L 95 2 L 5 -8 Z"
                fill="url(#scGrad)"
                filter="url(#glow)"
              />
              <circle cx="-32" cy="-22" r="22" fill="none" stroke="url(#scGrad)" strokeWidth="8" />
              <path d="M 0 0 L -18 -14" stroke="url(#scGrad)" strokeWidth="6" strokeLinecap="round" />
            </motion.g>

            {/* pivot screw */}
            <circle cx="0" cy="0" r="6" fill="url(#screw)" stroke="#3a2a08" strokeWidth="1" />

            {/* spark on cut */}
            <motion.circle
              cx="60"
              cy="0"
              r="3"
              fill="#fff3c2"
              style={{ opacity: useTransform(cut, [0, 12, 25], [0, 1, 0]) }}
            />
          </svg>
        </motion.div>

        {/* halo */}
        <div className="pointer-events-none absolute inset-0 -z-10 m-auto h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
      </motion.div>
    </div>
  );
}
