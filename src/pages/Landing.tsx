import { BookDemoModal } from "@/components/landing/BookDemoModal";
import { BookDemoProvider } from "@/components/landing/BookDemoContext";
import { BuiltForSecurity } from "@/components/landing/BuiltForSecurity";
import { EventsLegacy } from "@/components/landing/EventsLegacy";
import { Footer } from "@/components/landing/Footer";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Hero } from "@/components/landing/Hero";
import { Prizes } from "@/components/landing/Prizes";
import { Tracks } from "@/components/landing/Tracks";
import { WhyJoin } from "@/components/landing/WhyJoin";

export default function Landing() {
  return (
    <BookDemoProvider>
      <div className="min-h-screen bg-[var(--brutal-paper)]">
        <main id="main">
          <Hero />
          <WhyJoin />
          <Tracks />
          <HowItWorks />
          <BuiltForSecurity />
          <Prizes />
          <EventsLegacy />
        </main>

        <Footer />
      </div>

      {/* Page-level so the dialog is never clipped by a section's overflow. */}
      <BookDemoModal />
    </BookDemoProvider>
  );
}
