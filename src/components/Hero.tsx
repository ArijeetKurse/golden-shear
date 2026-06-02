import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { Particles } from "./Particles";
import { ScissorsScene } from "./ScissorsScene";

export function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section id="top" className="relative min-h-[200vh] overflow-hidden">
      {/* Sticky cinematic canvas */}
      <div className="sticky top-0 h-screen w-full overflow-hidden noise">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, oklch(0.14 0.01 80) 0%, oklch(0.05 0.003 60) 70%)",
          }}
        />
        <Particles count={60} />

        {/* Light streaks */}
        <div className="absolute inset-0 overflow-hidden">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute h-px w-1/3 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
              style={{
                top: `${20 + i * 30}%`,
                animation: `light-streak ${8 + i * 2}s ease-in-out ${i * 3}s infinite`,
              }}
            />
          ))}
        </div>

        <ScissorsScene />

        {/* Text overlay */}
        <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <p className="text-[10px] uppercase tracking-[0.6em] text-gold/80">
              Aurangabad · Est. 2018
            </p>
            <h1 className="font-display text-5xl leading-[0.95] tracking-tight md:text-8xl lg:text-9xl">
              <span className="block text-gradient-gold text-shadow-gold">BIG BOY</span>
              <span className="mt-2 block text-[0.4em] font-light tracking-[0.5em] text-foreground/70">
                THE ART OF GROOMING
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.4 }}
            className="flex flex-col items-center gap-6"
          >
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              A sanctuary for the modern gentleman. Master stylists, premium rituals,
              and an atmosphere reserved for those who demand more.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={onBook}
                data-cursor="hover"
                className="group relative overflow-hidden rounded-sm bg-gold px-8 py-4 text-xs uppercase tracking-[0.3em] text-onyx transition-transform hover:scale-[1.02]"
              >
                <span className="relative z-10">Reserve Your Chair</span>
                <span className="absolute inset-0 -translate-x-full bg-gold-bright transition-transform duration-500 group-hover:translate-x-0" />
              </button>
              <a
                href="#services"
                data-cursor="hover"
                className="rounded-sm border border-gold/40 px-8 py-4 text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold/10"
              >
                Explore Services
              </a>
            </div>
            <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
              <ArrowDown size={12} className="animate-bounce text-gold" />
              Scroll to begin
            </div>
          </motion.div>
        </div>

        {/* Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-onyx/30 via-transparent to-onyx" />
      </div>
    </section>
  );
}
