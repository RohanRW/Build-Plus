import PageHero from "@/components/page-hero";
import ProjectCard from "@/components/project-card";
import Reveal from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { experience } from "@/content/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/experience",
  "Development Experience",
  "Explore residential and commercial developments by Ray White Ltd. in Bashundhara R/A and Jolshiri Abashon, the experience behind Build Plus.",
);

export default function ExperiencePage() {
  const { rayWhiteDevelopments } = experience;
  const projects = rayWhiteDevelopments.projects;

  return (
    <div className="page-experience">
      <PageHero
        eyebrow={experience.hero.eyebrow}
        title={experience.hero.title}
        body={experience.hero.body}
        cta={{ label: "Visit Ray White Ltd.", href: "https://raywhiteltd.com/" }}
      />

      {/* Development Experience Behind BuildPlus */}
      <Section id="development-experience">
        <SectionHeading
          eyebrow={rayWhiteDevelopments.eyebrow}
          title={rayWhiteDevelopments.title}
          body={rayWhiteDevelopments.intro}
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 0.08} className="h-full">
              <ProjectCard
                project={project}
                developerLabel={rayWhiteDevelopments.developerLabel}
                developer={rayWhiteDevelopments.developer}
              />
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
}
