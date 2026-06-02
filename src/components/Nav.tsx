import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Nav({ onBook }: { onBook: () => void }) {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 200], [0, 1]);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: "Services" },
    { href: "#gallery", label: "Gallery" },
    { href: "#why", label: "Why Us" },
    { href: "#testimonials", label: "Stories" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0 border-b border-border/40 backdrop-blur-xl"
        style={{ opacity: bgOpacity, background: "oklch(0.05 0.003 60 / 0.7)" }}
      />
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">
        <a href="#top" className="group flex items-baseline gap-2" data-cursor="hover">
          <span className="font-display text-xl tracking-[0.3em] text-gradient-gold md:text-2xl">
            BIG BOY
          </span>
          <span className="text-[10px] tracking-[0.5em] text-muted-foreground">SALON</span>
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-cursor="hover"
                className="group relative text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={onBook}
            data-cursor="hover"
            className="hidden rounded-sm border border-gold/40 bg-gold/5 px-5 py-2.5 text-xs uppercase tracking-[0.25em] text-gold transition-all hover:bg-gold hover:text-onyx md:inline-block"
          >
            Book Now
          </button>
          <button
            className="text-foreground md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((s) => !s)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong border-t border-border/40 md:hidden"
        >
          <ul className="flex flex-col gap-1 px-6 py-6">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-3">
              <button
                onClick={() => { setOpen(false); onBook(); }}
                className="w-full rounded-sm bg-gold py-3 text-xs uppercase tracking-[0.25em] text-onyx"
              >
                Book Appointment
              </button>
            </li>
          </ul>
        </motion.div>
      )}
    </motion.header>
  );
}
