import { motion } from "framer-motion";
import { Calendar, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/917972181899?text=I%20want%20to%20book%20an%20appointment";

export function FloatingActions({ onBook }: { onBook: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 2.4 }}
      className="fixed bottom-6 right-6 z-40 flex flex-col gap-3"
    >
      <a
        href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hi BIG BOY Salon, I'd like to book an appointment.")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        data-cursor="hover"
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-onyx shadow-lg shadow-[#25D366]/30 transition-transform hover:scale-110"
      >
        <MessageCircle size={22} strokeWidth={1.5} />
      </a>
      <button
        onClick={onBook}
        aria-label="Book"
        data-cursor="hover"
        className="group inline-flex items-center gap-2 rounded-full bg-gold px-5 py-4 text-[10px] uppercase tracking-[0.3em] text-onyx shadow-[var(--shadow-gold)] transition-transform hover:scale-[1.04]"
      >
        <Calendar size={14} /> Book
      </button>
    </motion.div>
  );
}
