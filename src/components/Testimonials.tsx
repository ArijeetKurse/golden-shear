import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Aarav Sharma", role: "Entrepreneur", text: "The only salon in Aurangabad I trust. Every visit feels like a private ritual." },
  { name: "Rohan Patel", role: "Architect", text: "Precision, atmosphere, and a stylist who actually listens. Worth every rupee." },
  { name: "Vikram Singh", role: "Cricketer", text: "I've been to salons in Mumbai and Dubai. BIG BOY holds its own. Genuinely premium." },
  { name: "Karan Mehta", role: "Photographer", text: "The hair spa is unreal. Walked in tense, walked out renewed. Cinematic experience." },
  { name: "Devansh Joshi", role: "Founder", text: "Their attention to detail on the beard sculpt is on another level. New regular." },
  { name: "Aditya Rao", role: "Lawyer", text: "Hygiene, music, lighting, craft — every element is dialed in. This is luxury done right." },
];

function Card({ r }: { r: (typeof reviews)[0] }) {
  return (
    <div className="mx-4 w-[340px] shrink-0 md:w-[420px]">
      <div className="glass relative h-full rounded-sm p-8">
        <Quote size={28} className="mb-4 text-gold/40" strokeWidth={1.2} />
        <p className="font-display text-lg leading-relaxed text-foreground/90 md:text-xl">
          "{r.text}"
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-5">
          <div>
            <p className="text-sm font-medium">{r.name}</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{r.role}</p>
          </div>
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={12} className="fill-gold text-gold" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const loop = [...reviews, ...reviews];
  return (
    <section id="testimonials" className="relative overflow-hidden py-32 lg:py-40">
      <div className="mx-auto mb-20 max-w-7xl px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">05 — The Word</p>
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
            Stories from <span className="italic text-gradient-gold">the chair.</span>
          </h2>
        </motion.div>
      </div>

      <div
        className="relative"
        style={{
          maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee">
          {loop.map((r, i) => <Card key={i} r={r} />)}
        </div>
      </div>
    </section>
  );
}
