import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { WhyUs } from "@/components/WhyUs";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { FinalScene } from "@/components/FinalScene";
import { Footer } from "@/components/Footer";
import { BookingDialog } from "@/components/BookingDialog";
import { FloatingActions } from "@/components/FloatingActions";
import { Loader } from "@/components/Loader";
import { CustomCursor } from "@/components/CustomCursor";
import { GlobalBackground } from "@/components/GlobalBackground";
import { GlobalScene } from "@/components/GlobalScene";

const TITLE = "BIG BOY SALON · Luxury Men's Salon in Aurangabad";
const DESC = "Aurangabad's premier luxury salon for men. Master stylists, premium haircuts, beard styling, hair spa, coloring & grooming packages. Book the city's most refined chair.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "keywords", content: "best salon near me, best salon in aurangabad, men's salon aurangabad, haircut near me, professional hair stylist, luxury salon, beard styling, hair spa, grooming salon" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  const [open, setOpen] = useState(false);
  const onBook = () => setOpen(true);

  return (
    <>
      <Loader />
      <CustomCursor />
      <GlobalBackground />
      <GlobalScene />
      <Nav onBook={onBook} />
      <main className="relative z-10">
        <Hero onBook={onBook} />
        <Services onBook={onBook} />
        <Gallery />
        <WhyUs />
        <Testimonials />
        <Contact />
        <FinalScene />
      </main>
      <Footer />
      <FloatingActions onBook={onBook} />
      <BookingDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
