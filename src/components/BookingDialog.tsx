import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  customer_name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z.string().trim().regex(/^[+\d\s-]{8,20}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Enter a valid email").max(120).optional().or(z.literal("")),
  service_id: z.string().uuid("Select a service"),
  slot_id: z.string().uuid("Pick a time slot"),
  notes: z.string().max(500).optional(),
});

type Service = { id: string; name: string; price: number };
type Slot = { id: string; slot_date: string; slot_time: string };

export function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [services, setServices] = useState<Service[]>([]);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    email: "",
    service_id: "",
    slot_id: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    (async () => {
      const today = new Date().toISOString().split("T")[0];
      const [{ data: s }, { data: sl }] = await Promise.all([
        supabase.from("services").select("id,name,price").eq("active", true).order("name"),
        supabase
          .from("available_slots")
          .select("id,slot_date,slot_time")
          .eq("is_enabled", true)
          .eq("is_booked", false)
          .gte("slot_date", today)
          .order("slot_date")
          .order("slot_time"),
      ]);
      setServices(s ?? []);
      setSlots(sl ?? []);
    })();
  }, [open]);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const dates = Array.from(new Set(slots.map((s) => s.slot_date)));
  const [date, setDate] = useState("");
  const slotsForDate = slots.filter((s) => s.slot_date === date);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = schema.safeParse(form);
    if (!res.success) {
      const errs: Record<string, string> = {};
      res.error.issues.forEach((i) => (errs[String(i.path[0])] = i.message));
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const slot = slots.find((s) => s.id === form.slot_id)!;
    const { error } = await supabase.from("appointments").insert({
      customer_name: form.customer_name,
      phone: form.phone,
      email: form.email || null,
      service_id: form.service_id,
      slot_id: form.slot_id,
      slot_date: slot.slot_date,
      slot_time: slot.slot_time,
      notes: form.notes || null,
      status: "pending",
    });
    setSubmitting(false);
    if (error) {
      setErrors({ form: error.message });
      return;
    }
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
      setForm({ customer_name: "", phone: "", email: "", service_id: "", slot_id: "", notes: "" });
      setDate("");
    }, 2400);
  };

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
            <button onClick={onClose} className="absolute right-5 top-5 text-muted-foreground hover:text-gold" aria-label="Close">
              <X size={20} />
            </button>

            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold animate-pulse-gold">
                  <Check size={36} className="text-gold" />
                </div>
                <h3 className="font-display text-3xl text-gradient-gold">Appointment Requested</h3>
                <p className="mt-3 max-w-md text-sm text-muted-foreground">
                  Thank you. Our team will confirm your booking shortly.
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
                    <Field label="Full Name" error={errors.customer_name}>
                      <input value={form.customer_name} onChange={(e) => update("customer_name", e.target.value)} className={inputCls} placeholder="Aarav Sharma" />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className={inputCls} placeholder="+91 98765 43210" />
                    </Field>
                  </div>

                  <Field label="Email (optional)" error={errors.email}>
                    <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} className={inputCls} placeholder="you@email.com" />
                  </Field>

                  <Field label="Service" error={errors.service_id}>
                    <select value={form.service_id} onChange={(e) => update("service_id", e.target.value)} className={inputCls}>
                      <option value="">Select a service…</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} — ₹{s.price}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <div className="grid gap-5 md:grid-cols-2">
                    <Field label="Preferred Date" error={errors.slot_id}>
                      <select
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          update("slot_id", "");
                        }}
                        className={inputCls}
                      >
                        <option value="">Select a date…</option>
                        {dates.map((d) => (
                          <option key={d} value={d}>
                            {new Date(d).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Time Slot" error={errors.slot_id}>
                      <select value={form.slot_id} onChange={(e) => update("slot_id", e.target.value)} className={inputCls} disabled={!date}>
                        <option value="">{date ? "Select a time…" : "Pick a date first"}</option>
                        {slotsForDate.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.slot_time.slice(0, 5)}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Special Instructions" error={errors.notes}>
                    <textarea rows={3} value={form.notes} onChange={(e) => update("notes", e.target.value)} className={inputCls} placeholder="Any preferences, allergies, stylist requests…" />
                  </Field>

                  {errors.form && <p className="text-xs text-destructive">{errors.form}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-sm bg-gold px-6 py-4 text-xs uppercase tracking-[0.3em] text-onyx transition-transform hover:scale-[1.01] disabled:opacity-60"
                  >
                    {submitting && <Loader2 size={14} className="animate-spin" />}
                    {submitting ? "Booking…" : "Confirm Appointment"}
                  </button>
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
  "w-full rounded-sm border border-border bg-input/30 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-gold focus:bg-input/60 disabled:opacity-50";

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
