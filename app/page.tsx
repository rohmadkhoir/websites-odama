import Hero from "@/components/Hero";
import SectionAbout from "@/components/SectionAbout";
import SectionCastle from "@/components/SectionCastle";
import SectionWorks from "@/components/SectionWorks";
import SectionEnvelope from "@/components/SectionEnvelope";
import SectionPartners from "@/components/SectionPartners";
import SectionJournal from "@/components/SectionJournal";
import SectionWordGrid from "@/components/SectionWordGrid";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <main className="relative w-full">
      {/* Section 1 — Hero */}
      <Hero />
      {/* Section 2 — About, zooming into section 3 */}
      <SectionAbout />
      {/* Sections 3 & 4 — Showreel + Clients (shared castle background) */}
      <SectionCastle />
      {/* Section 5 — Selected work card stack */}
      <SectionWorks />
      {/* Section 6 — Envelope */}
      <SectionEnvelope />
      {/* Section 7 — Words from partners */}
      <SectionPartners />
      {/* Section 8 — Journal */}
      <SectionJournal />
      {/* Section 9 — Word grid */}
      <SectionWordGrid />
      {/* Section 10 — Footer */}
      <FooterSection />
    </main>
  );
}
