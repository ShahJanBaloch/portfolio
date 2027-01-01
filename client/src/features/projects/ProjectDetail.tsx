import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink, Github, Layers } from "lucide-react";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { LoadingState, ErrorState } from "../../components/ui/States";
import { useProject } from "../../hooks/useProject";
import { TechBadge } from "../../components/ui/Badge";
import { ButtonLink } from "../../components/ui/Button";
import { cn } from "../../lib/utils";

const categoryLabels: Record<string, string> = {
  web: "Web",
  mobile: "Mobile",
  "ai-iot": "AI / IoT",
};

function ProjectCover({ project }: { project: { title: string; category: string; thumbnail?: string } }) {
  if (project.thumbnail) {
    return (
      <img
        src={project.thumbnail}
        alt={`${project.title} cover`}
        className="h-full w-full object-cover"
        loading="eager"
        decoding="async"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-end overflow-hidden bg-gradient-to-br from-cyan-500/20 via-background to-violet-500/20"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <span className="absolute bottom-6 left-6 text-8xl font-semibold tracking-tight text-foreground/10 sm:text-9xl">
        {project.title.slice(0, 2).toUpperCase()}
      </span>
      <span className="relative z-10 m-6 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
        {categoryLabels[project.category] ?? project.category}
      </span>
    </div>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const { project, loading, error, reload } = useProject(slug);

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Shah Jan`;
    }
  }, [project]);

  if (loading) {
    return (
      <Section className="pt-4 sm:pt-8">
        <LoadingState label="Loading project…" />
      </Section>
    );
  }

  if (error || !project) {
    return (
      <Section className="pt-4 sm:pt-8">
        <ErrorState
          title="Project unavailable"
          description={error ?? "This project could not be found."}
          onRetry={reload}
        />
        <div className="mt-6 text-center">
          <Link to="/projects" className="text-sm font-medium text-foreground hover:opacity-70">
            ← Back to projects
          </Link>
        </div>
      </Section>
    );
  }

  return (
    <>
      <MetaTag
        title={`${project.title} | Shah Jan`}
        description={project.shortDescription}
        keywords={project.technologies.join(", ")}
      />

      <Section id="project" className="pt-4 sm:pt-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
              {categoryLabels[project.category] ?? project.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {project.shortDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <TechBadge key={technology}>{technology}</TechBadge>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:bg-secondary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 dark:bg-white dark:text-black"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live demo
                </a>
              ) : null}
            </div>
          </div>

          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-secondary">
            <ProjectCover project={project} />
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <SectionHeading eyebrow="Overview" title="About the project" />
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              {project.description ? <p>{project.description}</p> : null}
              {project.problem ? (
                <p>
                  <strong className="font-medium text-foreground">Problem: </strong>
                  {project.problem}
                </p>
              ) : null}
              {project.solution ? (
                <p>
                  <strong className="font-medium text-foreground">Solution: </strong>
                  {project.solution}
                </p>
              ) : null}
            </div>

            {project.features && project.features.length > 0 ? (
              <div className="mt-10">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Key features
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-600 dark:bg-cyan-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Layers className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                Technology stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.map((technology) => (
                  <TechBadge key={technology}>{technology}</TechBadge>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Code2 className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                Project details
              </h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Category</dt>
                  <dd className="font-medium text-foreground">
                    {categoryLabels[project.category] ?? project.category}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted-foreground">Technologies</dt>
                  <dd className="font-medium text-foreground">
                    {project.technologies.length}
                  </dd>
                </div>
                {project.featured ? (
                  <div className="flex items-center justify-between gap-3">
                    <dt className="text-muted-foreground">Status</dt>
                    <dd className="font-medium text-foreground">Featured</dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <ButtonLink to="/projects" variant="outline" size="sm" className="w-full">
              Browse all projects
            </ButtonLink>
          </aside>
        </div>
      </Section>
    </>
  );
}

export default ProjectDetail;