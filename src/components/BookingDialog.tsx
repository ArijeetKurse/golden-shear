import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle, Phone, Check } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const WHATSAPP = "917972181899";
const PHONE = "+910000000000";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+\d\s-]{8,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  service: z.string().min(1, "Select a service"),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  notes: z.string().max(500).optional(),
});

const services = [
  "Signature Haircut",
  "Beard Sculpting",
  "Hair Spa Therapy",
  "Hair Coloring",
  "Luxe Facial",
  "The Gentleman (Full)",
];

const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00", "20:30"];

export function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", date: "", time: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const buildMessage = (d: typeof form) =>
    `*New Booking — BIG BOY SALON*%0A%0A` +
    `*Name:* ${d.name}%0A` +
    `*Phone:* ${d.phone}%0A` +
    (d.email ? `*Email:* ${d.email}%0A` : "") +
    `*Service:* ${d.service}%0A` +
    `*Date:* ${d.date}%0A` +
    `*Time:* ${d.time}%0A` +
    (d.notes ? `*Notes:* ${d.notes}` : "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    const url = `https://wa.me/${WHATSAPP}?text=${buildMessage(form)}`;
    window.open(url, "_blank");
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
      setForm({ name: "", phone: "", email: "", service: "", date: "", time: "", notes: "" });
    }, 2200);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-onyx/80 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative my-12 w-full max-w-2xl rounded-sm p-8 md:p-12"
          >
            <button
              onClick={onClose}
              className="absolute right-5 top-5 text-muted-foreground transition-colors hover:text-gold"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold animate-pulse-gold">
                  <Check size={36} className="text-gold" />
                </div>
                <h3 className="font-display text-3xl text-gradient-gold">Appointment Requested</h3>
                <p className="mt-3 max-w-md text-sm text-muted-foreground">
                  Your details have been forwarded to our team via WhatsApp.
                  We'll confirm your slot within minutes.
                </p>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <p className="text-[10px] uppercase tracking-[0.6em] text-gold/80">Reserve</p>
                  <h3 className="mt-2 font-display text-3xl md:text-4xl">
                    Book Your <span className="text-gradient-gold italic">Appointment</span>
                  </h3>
                </div>

                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Full Name" error={errors.name}>
                      <input
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        className={inputCls}
                        placeholder="Aarav Sharma"
                      />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                        className={inputCls}
                        placeholder="+91 98765 43210"
                      />
                    </Field>
                  </div>

                  <Field label="Email (optional)" error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={inputCls}
                      placeholder="you@email.com"
                    />
                  </Field>

                  <Field label="Service" error={errors.service}>
                    <select
                      value={form.service}
                      onChange={(e) => update("service", e.target.value)}
                      className={inputCls}
                    >
                      <option value="">Select a service…</option>
                      {services.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </Field>

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Preferred Date" error={errors.date}>
                      <input
                        type="date"
                        min={today}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        className={inputCls}
                      />
                    </Field>
                    <Field label="Preferred Time" error={errors.time}>
                      <select
                        value={form.time}
                        onChange={(e) => update("time", e.target.value)}
                        className={inputCls}
                      >
                        <option value="">Select a time…</option>
                        {times.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </Field>
                  </div>

                  <Field label="Special Instructions" error={errors.notes}>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => update("notes", e.target.value)}
                      className={inputCls}
                      placeholder="Any preferences, allergies, stylist requests…"
                    />
                  </Field>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      className="group relative flex-1 overflow-hidden rounded-sm bg-gold px-6 py-4 text-xs uppercase tracking-[0.3em] text-onyx transition-transform hover:scale-[1.01]"
                    >
                      Confirm via WhatsApp
                    </button>
                    <a
                      href={`tel:${PHONE}`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/40 px-6 py-4 text-xs uppercase tracking-[0.3em] text-gold transition-colors hover:bg-gold/10"
                    >
                      <Phone size={14} /> Call
                    </a>
                  </div>
                  <p className="pt-2 text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    <MessageCircle size={11} className="mr-1 inline" />
                    Booking is confirmed once our team replies on WhatsApp
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const inputCls =
  "w-full rounded-sm border border-border bg-input/30 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:bg-input/60";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
