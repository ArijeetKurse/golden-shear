export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-onyx px-6 py-12 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display text-2xl tracking-[0.3em] text-gradient-gold">BIG BOY</div>
          <p className="mt-1 text-[10px] tracking-[0.5em] text-muted-foreground">SALON · AURANGABAD</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A sanctuary for the modern gentleman — where craft, atmosphere and detail
            converge into the city's most refined grooming experience.
          </p>
        </div>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-gold">Explore</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-foreground">Services</a></li>
            <li><a href="#gallery" className="hover:text-foreground">Gallery</a></li>
            <li><a href="#why" className="hover:text-foreground">Why Us</a></li>
            <li><a href="#testimonials" className="hover:text-foreground">Testimonials</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-gold">Visit</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Aurangabad, Maharashtra</li>
            <li>Mon — Sat · 10:00 — 22:00</li>
            <li>Sunday · 11:00 — 21:00</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-border/40 pt-6 text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:flex-row">
        <p>© {new Date().getFullYear()} BIG BOY Salon. All rights reserved.</p>
        <p>Crafted with precision.</p>
      </div>
    </footer>
  );
}
