import { useMemo, useState } from "react";
import { ArrowUpRight, Code2, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { LoadingState, ErrorState, EmptyState } from "../../components/ui/States";
import { useProjects } from "../../hooks/useProjects";
import { TechBadge } from "../../components/ui/Badge";
import { cn } from "../../lib/utils";

const categoryLabels: Record<string, string> = {
  web: "Web",
  mobile: "Mobile",
  "ai-iot": "AI / IoT",
};

const categoryFilters = [
  { label: "All", value: "All" },
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "AI / IoT", value: "ai-iot" },
];

function ProjectCover({ project }: { project: { title: string; category: string; thumbnail?: string } }) {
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
      className="relative h-full w-full overflow-hidden bg-gradient-to-br from-cyan-500/15 via-background to-violet-500/15"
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

export function Projects() {
  const { projects, loading, error, reload } = useProjects();
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.technologies.some((technology) =>
          technology.toLowerCase().includes(q),
        );
      return matchesCategory && matchesQuery;
    });
  }, [projects, activeCategory, query]);

  return (
    <>
      <MetaTag
        title="Projects | Shah Jan"
        description="A selection of Shah Jan's work — web platforms, mobile applications and applied AI systems."
        keywords="projects, web, mobile, ai, iot, portfolio"
      />

      <Section id="projects" className="pt-4 sm:pt-8">
        <SectionHeading
          eyebrow="Work"
          title="Projects."
          description="A selection of shipped work, from marketplaces and mobile apps to applied AI systems."
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categoryFilters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveCategory(filter.value)}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  activeCategory === filter.value
                    ? "bg-foreground text-background dark:bg-white dark:text-black"
                    : "bg-secondary text-muted-foreground hover:text-foreground",
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects or technologies"
              aria-label="Search projects"
              className="w-full rounded-lg border border-border bg-secondary/60 py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-8">
          {loading ? (
            <LoadingState label="Loading projects…" />
          ) : error ? (
            <ErrorState title="Projects unavailable" description={error} onRetry={reload} />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={Code2}
              title={projects.length === 0 ? "No projects published yet" : "No projects match"}
              description={
                projects.length === 0
                  ? "Projects are added through the admin dashboard and appear here once published."
                  : "Try a different category or search term."
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {filtered.map((project, index) => (
                <Link
                  key={project._id}
                  to={`/projects/${project.slug}`}
                  className={cn(
                    "group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5",
                    index === 0 && filtered.length > 2 ? "md:col-span-2 md:grid md:grid-cols-[1.05fr_1fr]" : "",
                  )}
                >
                  <div
                    className={cn(
                      "overflow-hidden",
                      index === 0 && filtered.length > 2
                        ? "aspect-[16/10] md:aspect-auto"
                        : "aspect-[16/9]",
                    )}
                  >
                    <ProjectCover project={project} />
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
                      {project.technologies.slice(0, index === 0 && filtered.length > 2 ? 5 : 4).map((technology) => (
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
        </div>
      </Section>
    </>
  );
}

export default Projects;