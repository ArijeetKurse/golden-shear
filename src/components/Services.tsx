import { motion } from "framer-motion";
import { Scissors, Sparkles, Droplets, Palette, Wind, Crown } from "lucide-react";

const services = [
  { icon: Scissors, name: "Signature Haircut", desc: "Precision cuts tailored to your bone structure & lifestyle.", price: "₹ 800" },
  { icon: Wind, name: "Beard Sculpting", desc: "Hot towel ritual, line-up, and master finish for definition.", price: "₹ 500" },
  { icon: Droplets, name: "Hair Spa Therapy", desc: "Deep nourishment with cold-pressed botanical oils.", price: "₹ 1,200" },
  { icon: Palette, name: "Hair Coloring", desc: "Ammonia-free global tones and statement highlights.", price: "₹ 2,500" },
  { icon: Sparkles, name: "Luxe Facial", desc: "Korean glass-skin protocol with cooling jade massage.", price: "₹ 1,800" },
  { icon: Crown, name: "The Gentleman", desc: "All-inclusive grooming ritual. Two-hour escape.", price: "₹ 3,500" },
];

export function Services({ onBook }: { onBook: () => void }) {
  return (
    <section id="services" className="relative px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 max-w-2xl"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">02 — The Craft</p>
          <h2 className="font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Services
            <span className="block text-gradient-gold italic">refined.</span>
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Every service is a ritual. Built around the world's finest tools, products,
            and the steady hands of stylists who treat your chair like a stage.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px overflow-hidden border border-border/40 bg-border/40 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.button
              key={s.name}
              onClick={onBook}
              data-cursor="hover"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col items-start gap-6 bg-background p-10 text-left transition-colors hover:bg-card"
            >
              <div className="absolute inset-x-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              <div className="rounded-sm border border-gold/30 bg-gold/5 p-3 text-gold transition-all group-hover:bg-gold group-hover:text-onyx">
                <s.icon size={22} strokeWidth={1.2} />
              </div>
              <div className="space-y-3">
                <h3 className="font-display text-2xl md:text-3xl">{s.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              </div>
              <div className="mt-auto flex w-full items-center justify-between border-t border-border/40 pt-5">
                <span className="text-xs uppercase tracking-[0.3em] text-gold">{s.price}</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-hover:text-gold">
                  Reserve →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
