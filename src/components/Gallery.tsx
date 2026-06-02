import { motion } from "framer-motion";
import { useState } from "react";

const items = [
  { before: "linear-gradient(135deg,#2a2a2a,#0a0a0a)", after: "linear-gradient(135deg,#c9a64c,#3a2a08)", label: "Fade & Texture" },
  { before: "linear-gradient(135deg,#1a1a1a,#2a2a2a)", after: "linear-gradient(135deg,#e8c075,#5a3e10)", label: "Beard Reshape" },
  { before: "linear-gradient(135deg,#0d0d0d,#1f1f1f)", after: "linear-gradient(135deg,#f4d27a,#8e6219)", label: "Color Transform" },
  { before: "linear-gradient(135deg,#1a1a1a,#080808)", after: "linear-gradient(135deg,#fff3c2,#b8862f)", label: "Signature Cut" },
];

function Card({ item, i }: { item: (typeof items)[0]; i: number }) {
  const [hover, setHover] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      data-cursor="hover"
      className="group relative aspect-[3/4] overflow-hidden bg-card"
    >
      <div className="absolute inset-0" style={{ background: item.before }} />
      <motion.div
        animate={{ clipPath: hover ? "inset(0 0 0 0)" : "inset(0 100% 0 0)" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
        style={{ background: item.after }}
      />
      {/* Decorative silhouette overlay */}
      <svg className="absolute inset-0 h-full w-full opacity-30 mix-blend-overlay" viewBox="0 0 100 130" preserveAspectRatio="xMidYMid slice">
        <ellipse cx="50" cy="45" rx="22" ry="28" fill="black" />
        <path d="M 28 70 Q 50 50 72 70 L 78 130 L 22 130 Z" fill="black" />
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-onyx via-onyx/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div>
          <p className="text-[10px] uppercase tracking-[0.4em] text-gold">
            {hover ? "After" : "Before"}
          </p>
          <p className="mt-1 font-display text-xl text-foreground">{item.label}</p>
        </div>
        <div className="h-8 w-8 rounded-full border border-gold/60 bg-onyx/40 backdrop-blur transition-transform group-hover:scale-110" />
      </div>
      <div className="absolute left-6 top-6 h-px w-12 origin-left scale-x-0 bg-gold transition-transform duration-700 group-hover:scale-x-100" />
    </motion.div>
  );
}

export function Gallery() {
  return (
    <section id="gallery" className="relative px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20 flex flex-wrap items-end justify-between gap-8"
        >
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">03 — Transformations</p>
            <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
              Before <span className="italic text-gradient-gold">/</span> After
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground">
            Hover to witness the craft. Every transformation begins with a consultation
            and ends with a story worth retelling.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((it, i) => (
            <Card key={i} item={it} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
