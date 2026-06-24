import { SiteNavigation } from "@/components/layout/SiteNavigation";
import { CinematicOpening } from "@/components/scenes/CinematicOpening";
import { IntroStatements } from "@/components/scenes/IntroStatements";
import { JourneyTimeline } from "@/components/scenes/JourneyTimeline";
import { ProjectShowcase } from "@/components/scenes/ProjectShowcase";
import { SkillsScene } from "@/components/scenes/SkillsScene";
import { MetricsScene } from "@/components/scenes/MetricsScene";
import { FutureVision } from "@/components/scenes/FutureVision";
import { LinkedInProfileSection } from "@/components/scenes/LinkedInProfileSection";
import { ContactFinale } from "@/components/scenes/ContactFinale";

export default function HomePage() {
  return (
    <>
      <SiteNavigation />

      <main>
        {/* Scene 1 — Opening Film Sequence */}
        <CinematicOpening />

        {/* Scene 2 — Introduction Statements */}
        <IntroStatements />

        {/* Scene 3 — My Journey */}
        <JourneyTimeline />

        {/* Scene 4 & 5 — Project Showcase + Case Studies */}
        <ProjectShowcase />

        {/* Scene 6 — Skills */}
        <SkillsScene />

        {/* Scene 7 — Impact Metrics */}
        <MetricsScene />

        {/* Scene 8 — Future Vision */}
        <FutureVision />

        {/* Dedicated Scene — Professional LinkedIn Presence */}
        <LinkedInProfileSection />

        {/* Scene 9 — Contact Finale */}
        <ContactFinale />
      </main>
    </>
  );
}
