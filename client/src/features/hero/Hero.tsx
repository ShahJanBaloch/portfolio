import { useEffect, useState } from "react";
import axios from "axios";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCode } from "react-icons/fi";
import { Link } from "react-router-dom";
import type { Certificate, Project } from "shared";
import profileImage from "../../../../profile images/Shah Jan Profile Pic.jpg";
import MetaTag from "../../components/MetaTag";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shah-jan44/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/ShahJanBaloch",
    icon: FaGithub,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923221636023",
    icon: FaWhatsapp,
  },
];

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <div className="mb-10 max-w-2xl">
    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
      {eyebrow}
    </p>
    <h2 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
      {title}
    </h2>
    <p className="mt-3 leading-7 text-muted-foreground">{description}</p>
  </div>
);

export const Hero = () => {
  const [profileImageAvailable, setProfileImageAvailable] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [certificatesLoading, setCertificatesLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);
  const [certificatesError, setCertificatesError] = useState(false);

  useEffect(() => {
    axios
      .get<{ data: Project[] | null }>("/api/projects")
      .then((response) => {
        if (!Array.isArray(response.data.data)) {
          throw new Error("Projects response did not contain a list");
        }
        setProjects(response.data.data.slice(0, 3));
      })
      .catch(() => setProjectsError(true))
      .finally(() => setProjectsLoading(false));

    axios
      .get<{ data: Certificate[] | null }>("/api/certificates")
      .then((response) => {
        if (!Array.isArray(response.data.data)) {
          throw new Error("Certificates response did not contain a list");
        }
        setCertificates(response.data.data.slice(0, 3));
      })
      .catch(() => setCertificatesError(true))
      .finally(() => setCertificatesLoading(false));
  }, []);

  return (
    <>
      <MetaTag
        title="Shah Jan | Full-Stack, Mobile & AI Engineer"
        description="Full-stack developer and Computer Science student at the University of Turbat. Building web platforms, mobile apps, and AI integrations."
        keywords="Shah Jan, full-stack developer, mobile engineer, AI engineer, React, TypeScript, Flutter, portfolio"
      />

      <section
        id="home"
        className="scroll-mt-24 py-12 sm:py-20 lg:py-24"
        aria-labelledby="home-title"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-full border border-dashed border-primary/20"
            />
            <div className="relative aspect-square overflow-hidden rounded-full bg-accent shadow-[0_24px_60px_-28px_rgba(15,23,42,0.35)]">
              {profileImageAvailable ? (
                <img
                  src={profileImage}
                  alt="Portrait of Shah Jan"
                  className="h-full w-full object-cover"
                  onError={() => setProfileImageAvailable(false)}
                />
              ) : (
                <div
                  className="flex h-full w-full items-center justify-center font-heading text-7xl font-bold text-foreground"
                  role="img"
                  aria-label="Profile photo placeholder for Shah Jan"
                >
                  SJ
                </div>
              )}
            </div>
            <div className="absolute -bottom-3 right-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold text-foreground shadow-sm sm:right-0 transition-colors duration-300">
              Turbat, Pakistan
            </div>
          </div>

          <div className="text-center md:text-left">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Developer · Builder · Learner
            </p>
            <h1
              id="home-title"
              className="font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Hi, I’m Shah Jan.
            </h1>
            <h2 className="mt-4 font-heading text-xl font-semibold text-primary sm:text-2xl">
              Full-Stack, Mobile &amp; AI Engineer
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground md:mx-0">
              I architect full-stack web platforms, cross-platform mobile applications, and practical AI integrations. My work spans from database schema design to production deployment, with a focus on clean, maintainable code and user-centered experiences.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:bg-primary/90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Explore my work <FiArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground transition-all duration-200 hover:border-primary/50 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Get in touch
              </Link>
            </div>

            <div className="mt-8 flex justify-center gap-3 md:justify-start">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Icon aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="education"
        className="scroll-mt-24 border-t border-border py-16 sm:py-20"
        aria-labelledby="education-title"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="01 / Education"
            title="A foundation for what’s next."
            description="Learning the principles behind the software I build."
          />
          <article className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors duration-300 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-2xl text-primary">
              <FiBookOpen aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-primary">
                2021 — Present
              </p>
              <h3
                id="education-title"
                className="mt-1 font-heading text-xl font-bold text-card-foreground"
              >
                BS in Computer Science
              </h3>
              <p className="mt-1 text-muted-foreground">University of Turbat</p>
            </div>
            <span className="w-fit rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground">
              Turbat, Pakistan
            </span>
          </article>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-24 border-t border-border py-16 sm:py-20"
        aria-labelledby="projects-title"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="02 / Selected work"
            title="A few things I’ve built."
            description="A growing collection of web, mobile, and technology projects."
          />
          <h2 id="projects-title" className="sr-only">
            Selected projects
          </h2>
          {projectsLoading ? (
            <p className="text-sm text-muted-foreground" role="status">
              Loading projects…
            </p>
          ) : projectsError ? (
            <p
              className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 text-sm text-destructive"
              role="alert"
            >
              Projects couldn’t be loaded right now. Please try again later or
              visit the{" "}
              <Link className="font-semibold underline" to="/projects">
                projects page
              </Link>
              .
            </p>
          ) : projects.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <article
                  key={project._id}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-lg font-bold text-primary">
                      <FiCode aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium tabular-nums text-muted-foreground">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {project.category.replace("-", " / ")}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold text-card-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies
                      .slice(0, 3)
                      .map((technology: string) => (
                        <span
                          key={technology}
                          className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                        >
                          {technology}
                        </span>
                      ))}
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
                  >
                    Project details <FiArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
              <p className="font-medium text-card-foreground">
                New work is on the way.
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Visit the projects page to see the full portfolio.
              </p>
              <Link
                to="/projects"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
              >
                Browse projects <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section
        id="awards"
        className="scroll-mt-24 border-t border-border py-16 sm:py-20"
        aria-labelledby="awards-title"
      >
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="03 / Recognition"
            title="Awards & certificates."
            description="Milestones and learning worth sharing."
          />
          <h2 id="awards-title" className="sr-only">
            Awards and certificates
          </h2>
          {certificatesLoading ? (
            <p className="text-sm text-muted-foreground" role="status">
              Loading certificates…
            </p>
          ) : certificatesError ? (
            <p
              className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 text-sm text-destructive"
              role="alert"
            >
              Certificates couldn’t be loaded right now. Please try again later
              or visit the{" "}
              <Link className="font-semibold underline" to="/certificates">
                certificates page
              </Link>
              .
            </p>
          ) : certificates.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {certificates.map((certificate) => (
                <article
                  key={certificate._id}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5 transition-colors duration-300"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-xl text-primary">
                    <FiAward aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading font-bold text-card-foreground">
                      {certificate.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {certificate.issuer}
                    </p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {certificate.date}
                    </p>
                    <a
                      href={certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary/80 transition-colors duration-200"
                    >
                      View certificate <FiArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center">
              <p className="font-medium text-card-foreground">
                Achievements will appear here soon.
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Check back for new certificates and awards.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Hero;