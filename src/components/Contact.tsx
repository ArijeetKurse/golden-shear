import { motion } from "framer-motion";
import { MapPin, Phone, Clock, MessageCircle, Navigation } from "lucide-react";

const PHONE = "+910000000000";
const WHATSAPP_URL = "https://wa.me/917972181899?text=I%20want%20to%20book%20an%20appointment";
const MAPS_LINK = "https://maps.app.goo.gl/rCzXWbyWXUBcLnMp6";
const EMBED_QUERY = encodeURIComponent("BIG BOY SALON, Aurangabad, Maharashtra");

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-16 max-w-2xl"
        >
          <p className="mb-4 text-[10px] uppercase tracking-[0.6em] text-gold/80">06 — Visit</p>
          <h2 className="font-display text-5xl leading-[1.05] md:text-7xl">
            Find the <span className="italic text-gradient-gold">sanctuary.</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative overflow-hidden rounded-sm border border-border/40 lg:col-span-3"
          >
            <div className="aspect-[4/3] w-full">
              <iframe
                title="BIG BOY SALON location"
                src={`https://maps.google.com/maps?q=${EMBED_QUERY}&output=embed`}
                className="h-full w-full grayscale-[60%] invert-[0.92] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-sm bg-gold px-5 py-3 text-xs uppercase tracking-[0.25em] text-onyx transition-transform hover:scale-[1.03]"
            >
              <Navigation size={14} /> Get Directions
            </a>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="space-y-px overflow-hidden rounded-sm border border-border/40 bg-border/40 lg:col-span-2"
          >
            <div className="space-y-3 bg-background p-8">
              <div className="flex items-center gap-3 text-gold">
                <MapPin size={18} strokeWidth={1.2} />
                <p className="text-[10px] uppercase tracking-[0.3em]">Address</p>
              </div>
              <p className="text-sm text-muted-foreground">
                BIG BOY SALON<br />
                Aurangabad, Maharashtra, India
              </p>
            </div>

            <div className="space-y-3 bg-background p-8">
              <div className="flex items-center gap-3 text-gold">
                <Clock size={18} strokeWidth={1.2} />
                <p className="text-[10px] uppercase tracking-[0.3em]">Hours</p>
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>Mon — Sat · 10:00 — 22:00</p>
                <p>Sunday · 11:00 — 21:00</p>
              </div>
            </div>

            <div className="space-y-3 bg-background p-8">
              <div className="flex items-center gap-3 text-gold">
                <Phone size={18} strokeWidth={1.2} />
                <p className="text-[10px] uppercase tracking-[0.3em]">Reach Us</p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={`tel:${PHONE}`}
                  data-cursor="hover"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/40 px-4 py-3 text-xs uppercase tracking-[0.25em] text-gold transition-colors hover:bg-gold hover:text-onyx"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi BIG BOY Salon, I'd like to book an appointment.")}`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="hover"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#25D366] px-4 py-3 text-xs uppercase tracking-[0.25em] text-onyx transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
