import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Code2, Layers, Sparkles } from "lucide-react";
import { Hero } from "../hero/Hero";
import profileImage from "../../../../profile images/Shah Jan Profile Pic.jpg";
import { useProjects } from "../../hooks/useProjects";
import { useSkills } from "../../hooks/useSkills";
import { useCertificates } from "../../hooks/useCertificates";
import { Section, SectionHeading } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { LoadingState, ErrorState, EmptyState } from "../../components/ui/States";
import { ButtonLink } from "../../components/ui/Button";
import { TechBadge } from "../../components/ui/Badge";
import { cn } from "../../lib/utils";
import { siteConfig } from "../../lib/site-config";

const categoryLabels: Record<string, string> = {
  web: "Web",
  mobile: "Mobile",
  "ai-iot": "AI / IoT",
};

const skillCategoryLabels: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  mobile: "Mobile",
  data: "Data",
  ai: "AI & ML",
  tools: "Tools",
};

const journey = [
  {
    year: "2021",
    title: "Started Computer Science",
    body: "Began a BS in Computer Science at the University of Turbat.",
  },
  {
    year: "2022",
    title: "Web foundations",
    body: "HTML, CSS and JavaScript, building responsive pages and a university portal.",
  },
  {
    year: "2023",
    title: "Full-stack engineering",
    body: "React, TypeScript, Node.js and MongoDB; shipped the DTAN marketplace and Baloch-RAAHNUMA.",
  },
  {
    year: "2024",
    title: "Mobile and applied AI",
    body: "Flutter and Dart for mobile products; computer-vision work with OpenCV.",
  },
  {
    year: "2026",
    title: "A year of shipping",
    body: "GuardianX, Baloch Vehicle Service, an NSCT prompt-engineering platform and this portfolio.",
  },
  {
    year: "2027",
    title: "Now",
    body: "Completing the degree and taking on selective collaboration.",
  },
];

function ProjectCover({ project, compact = false }: { project: { title: string; category: string; thumbnail?: string }; compact?: boolean }) {
  if (project.thumbnail) {
    return (
      <img
        src={project.thumbnail}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative h-full w-full overflow-hidden bg-gradient-to-br from-cyan-500/15 via-background to-violet-500/15",
        compact ? "aspect-[16/9]" : "aspect-[4/3]",
      )}
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <span className="absolute bottom-3 left-4 text-6xl font-semibold tracking-tight text-foreground/10 sm:text-7xl">
        {project.title.slice(0, 2).toUpperCase()}
      </span>
      <span className="absolute left-4 top-4 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {categoryLabels[project.category] ?? project.category}
      </span>
    </div>
  );
}

export function Home() {
  const { projects, loading: projectsLoading, error: projectsError, reload: reloadProjects } = useProjects();
  const { skills, loading: skillsLoading, error: skillsError, reload: reloadSkills } = useSkills();
  const { certificates, loading: certificatesLoading, error: certificatesError, reload: reloadCertificates } = useCertificates();

  const featured = (projects.filter((project) => project.featured).length
    ? projects.filter((project) => project.featured)
    : projects
  ).slice(0, 3);

  const groupedSkills = Object.entries(
    skills.reduce<Record<string, string[]>>((acc, skill) => {
      acc[skill.category] = acc[skill.category] ?? [];
      acc[skill.category].push(skill.name);
      return acc;
    }, {}),
  ).sort(([a], [b]) => a.localeCompare(b));

  return (
    <>
      <Hero />

      <Section id="featured-work" aria-labelledby="featured-work-title">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Things I've built and{" "}
              <span className="text-gradient">shipped.</span>
            </>
          }
          description="Production web platforms, mobile applications and applied AI systems — each with a real problem, a real solution and a public repository."
          titleId="featured-work-title"
        />

        {projectsLoading ? (
          <LoadingState label="Loading projects…" />
        ) : projectsError ? (
          <ErrorState title="Projects unavailable" description={projectsError} onRetry={reloadProjects} />
        ) : featured.length === 0 ? (
          <EmptyState
            icon={Code2}
            title="Work is on the way"
            description="New projects will appear here as they are published through the admin dashboard."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {featured.map((project, index) => (
              <Link
                key={project._id}
                to={`/projects/${project.slug}`}
                className={cn(
                  "group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5",
                  index === 0 ? "md:col-span-2 md:grid md:grid-cols-[1.05fr_1fr]" : "",
                )}
              >
                <div className={cn("overflow-hidden", index === 0 ? "aspect-[16/10] md:aspect-auto" : "aspect-[16/9]")}>
                  <ProjectCover project={project} compact={index !== 0} />
                </div>
                <div className="flex flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                      {categoryLabels[project.category] ?? project.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {project.technologies.length} technologies
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, index === 0 ? 5 : 4).map((technology) => (
                      <TechBadge key={technology}>{technology}</TechBadge>
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                    View case study
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!projectsLoading && !projectsError && projects.length > featured.length ? (
          <div className="mt-8 text-center">
            <ButtonLink to="/projects" variant="outline" size="sm">
              Browse all {projects.length} projects
            </ButtonLink>
          </div>
        ) : null}
      </Section>

      <Section id="about-teaser" className="border-t border-border">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <Reveal className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-secondary">
              <img
                src={profileImage}
                alt="Portrait of Shah Jan"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 hidden rounded-2xl border border-border bg-card/90 px-4 py-3 text-sm shadow-lg backdrop-blur sm:block">
              <p className="font-medium text-foreground">Available for</p>
              <p className="text-xs text-muted-foreground">
                selective collaborations
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Building software close to the problem.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm Shah Jan, a full-stack, mobile and AI engineer based in
                Turbat, Pakistan, and a BS Computer Science student at the
                University of Turbat. I work across the stack — React and
                TypeScript frontends, Node.js and Python services, Flutter mobile
                apps and applied AI with computer vision.
              </p>
              <p>
                My projects are small-to-medium products with real users and real
                constraints: a marketplace for Balochi artisans, a smart security
                system, a vehicle-service mobile app and an opportunities
                platform for Balochistan youth.
              </p>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5 text-sm">
              <div>
                <dt className="text-muted-foreground">Education</dt>
                <dd className="mt-1 font-medium text-foreground">
                  BS Computer Science
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">University</dt>
                <dd className="mt-1 font-medium text-foreground">
                  University of Turbat
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Location</dt>
                <dd className="mt-1 font-medium text-foreground">
                  Turbat, Pakistan
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Focus</dt>
                <dd className="mt-1 font-medium text-foreground">
                  Web · Mobile · AI
                </dd>
              </div>
            </dl>
            <div className="mt-7">
              <ButtonLink to="/about" variant="outline" size="sm">
                More about me
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="journey" className="border-t border-border bg-secondary/30">
        <SectionHeading
          eyebrow="Journey"
          title="How the work has evolved."
          description="From web fundamentals to full-stack products and applied AI — one project at a time."
        />
        <ol className="relative border-l border-border pl-6 sm:pl-8">
          {journey.map((item, index) => (
            <li key={item.year} className="relative pb-8 last:pb-0">
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-cyan-600 dark:bg-cyan-400"
              />
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                <span className="text-sm font-medium text-cyan-700 dark:text-cyan-400">
                  {item.year}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="capabilities" className="border-t border-border">
        <SectionHeading
          eyebrow="Capabilities"
          title="The tools I reach for."
          description="Grouped by discipline. Each one is tied to shipped work, not a checklist."
        />
        {skillsLoading ? (
          <LoadingState label="Loading skills…" />
        ) : skillsError ? (
          <ErrorState title="Skills unavailable" description={skillsError} onRetry={reloadSkills} />
        ) : groupedSkills.length === 0 ? (
          <EmptyState
            icon={Layers}
            title="No skills published yet"
            description="Skill records are added through the admin dashboard and appear here once published."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {groupedSkills.map(([category, names]) => (
              <div
                key={category}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-cyan-500/30"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    {skillCategoryLabels[category] ?? category}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    {names.length}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {names.slice(0, 8).map((name) => (
                    <TechBadge key={name}>{name}</TechBadge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {!skillsLoading && !skillsError && skills.length > 0 ? (
          <div className="mt-8 text-center">
            <ButtonLink to="/skills" variant="outline" size="sm">
              View full toolkit
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        ) : null}
      </Section>

      <Section id="certificates" className="border-t border-border bg-secondary/30">
        <SectionHeading
          eyebrow="Recognition"
          title="Certificates and training."
          description="Formal programs and credentials, added as they are completed."
        />
        {certificatesLoading ? (
          <LoadingState label="Loading certificates…" />
        ) : certificatesError ? (
          <ErrorState
            title="Certificates unavailable"
            description={certificatesError}
            onRetry={reloadCertificates}
          />
        ) : certificates.length === 0 ? (
          <EmptyState
            icon={Award}
            title="No certificates published yet"
            description="Certificates are added through the admin dashboard and appear here once published. In the meantime, the work above is the strongest signal."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certificates.slice(0, 3).map((certificate) => (
              <article
                key={certificate._id}
                className="flex flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-cyan-500/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                    <Award className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-foreground">
                      {certificate.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {certificate.issuer}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  {certificate.issueDate}
                </p>
                {certificate.verificationUrl ? (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                  >
                    Verify
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        )}
        {!certificatesLoading && !certificatesError && certificates.length > 0 ? (
          <div className="mt-8 text-center">
            <ButtonLink to="/certificates" variant="outline" size="sm">
              View all certificates
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        ) : null}
      </Section>

      <Section id="contact-cta" className="border-t border-border">
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Have a project worth building?
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                I'm open to selective collaborations across web platforms, mobile
                products and applied AI. Tell me about the problem and I'll tell
                you if I'm the right person for it.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink to="/contact" size="lg">
                Start a conversation
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border px-7 text-base font-medium transition-colors hover:bg-secondary"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

export default Home;