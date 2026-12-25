import { AskTerminal } from '@/components/portfolio/ask-terminal';
import { ContactSection } from '@/components/portfolio/contact-section';
import { ExperienceSection } from '@/components/portfolio/experience-section';
import { Hero } from '@/components/portfolio/hero';
import { MetricsStrip } from '@/components/portfolio/metrics-strip';
import { ProjectsSection } from '@/components/portfolio/projects-section';
import { SiteHeader } from '@/components/portfolio/site-header';
import { SkillsSection } from '@/components/portfolio/skills-section';

export default function PortfolioPage() {
  return (
    <>
      <a
        href="#ask"
        className="sr-only z-50 rounded-md bg-mint px-4 py-2 font-semibold text-mint-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the terminal
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <MetricsStrip />
        <AskTerminal />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
      </main>
      <ContactSection />
    </>
  );
}
