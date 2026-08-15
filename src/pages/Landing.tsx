import { BookDemo } from "@/components/landing/BookDemo";
import { BuiltForSecurity } from "@/components/landing/BuiltForSecurity";
import { EventsLegacy } from "@/components/landing/EventsLegacy";
import { Footer } from "@/components/landing/Footer";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Hero } from "@/components/landing/Hero";
import { Prizes } from "@/components/landing/Prizes";
import { Sponsors } from "@/components/landing/Sponsors";
import { Tracks } from "@/components/landing/Tracks";
import { WhyJoin } from "@/components/landing/WhyJoin";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#f7f7f7]">
      <main id="main">
        <Hero />
        <WhyJoin />
        <Tracks />
        <HowItWorks />
        <BuiltForSecurity />
        <Prizes />
        <Sponsors />
        <EventsLegacy />
        <BookDemo />
      </main>

      <Footer />
    </div>
  );
}
