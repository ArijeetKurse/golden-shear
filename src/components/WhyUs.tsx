import { motion } from "framer-motion";
import { Award, Leaf, ShieldCheck, UserCheck } from "lucide-react";

const pillars = [
  { icon: Award, n: "01", title: "Master Stylists", desc: "Trained in London & Milan. Years of craft, distilled into every cut." },
  { icon: Leaf, n: "02", title: "Premium Products", desc: "Curated from American Crew, Wahl, L'Oréal Professionnel & Kérastase." },
  { icon: ShieldCheck, n: "03", title: "Hygienic Sanctuary", desc: "Single-use blades. Sterilized tools. Spa-grade air filtration." },
  { icon: UserCheck, n: "04", title: "Personalized Styling", desc: "Bone-structure analysis & lifestyle consultation before every service." },
];

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden px-6 py-32 lg:px-12 lg:py-40">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(oklch(0.82 0.14 85) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.14 85) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-20 max-w-2xl"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">04 — The Standard</p>
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
            Why men choose <span className="text-gradient-gold italic">BIG BOY.</span>
          </h2>
        </motion.div>

        <div className="grid gap-px bg-border/40 md:grid-cols-2">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative flex gap-8 bg-background p-10 md:p-14"
            >
              <div className="font-display text-5xl text-gold/30 transition-colors group-hover:text-gold md:text-6xl">
                {p.n}
              </div>
              <div className="flex-1 space-y-4">
                <p.icon size={28} strokeWidth={1.2} className="text-gold" />
                <h3 className="font-display text-2xl md:text-3xl">{p.title}</h3>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
