import { NavbarChrome } from "@/sections/NavbarChrome";
import { HeroPlayground } from "@/sections/HeroPlayground";
import { VelocityMarquee } from "@/sections/VelocityMarquee";
import { AboutBentoSection } from "@/sections/AboutBentoSection";
import { ProjectsSection } from "@/sections/ProjectsSection";
import { ExperienceAccordion } from "@/sections/ExperienceAccordion";
import { InteractiveFooter } from "@/sections/InteractiveFooter";
import { fetchGitHubPortfolioData } from "@/lib/github";

export const revalidate = 1800;

export default async function HomePage() {
  const githubData = await fetchGitHubPortfolioData();

  return (
    <div className="min-h-screen flex flex-col">
      <NavbarChrome />
      <main className="flex-1">
        <HeroPlayground
          publicRepoCount={githubData.publicRepos}
          syncedLive={githubData.syncedLive}
        />
        <VelocityMarquee />
        <AboutBentoSection publicRepoCount={githubData.publicRepos} />
        <ProjectsSection initialGitHub={githubData} />
        <ExperienceAccordion />
      </main>
      <InteractiveFooter />
    </div>
  );
}
