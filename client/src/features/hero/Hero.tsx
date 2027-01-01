import { useEffect, useState } from "react";
import axios from "axios";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiAward, FiBookOpen, FiCode, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Certificate, Project } from "shared";
import profileImage from "../../../../profile images/Shah Jan Profile Pic.jpg";
import MetaTag from "../../components/MetaTag";
import { useTypewriter } from "../../hooks/useTypewriter";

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

const typewriterPhrases = ["Full-Stack Engineer", "Flutter Developer", "AI Integrator"];

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="mb-10"
  >
    <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
      {eyebrow}
    </p>
    <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
      {title}
    </h2>
    <p className="mt-3 text-base text-muted-foreground max-w-2xl">
      {description}
    </p>
  </motion.div>
);

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemFadeIn = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

export const Hero = () => {
  const [profileImageAvailable, setProfileImageAvailable] = useState(true);
  const [projects, setProjects] = useState<Project[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [certificatesLoading, setCertificatesLoading] = useState(true);
  const [projectsError, setProjectsError] = useState(false);
  const [certificatesError, setCertificatesError] = useState(false);
  const { displayText, showCursor } = useTypewriter({ phrases: typewriterPhrases });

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
        className="scroll-mt-20 py-20 sm:py-28 lg:py-36"
        aria-labelledby="home-title"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="flex flex-col-reverse items-center gap-14 md:flex-row md:items-center md:gap-20"
          >
            <motion.div variants={itemFadeIn} className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs text-muted-foreground mb-6">
                <FiMapPin className="h-3 w-3" />
                Turbat, Pakistan
              </div>
              <h1
                id="home-title"
                className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                <span className="text-gradient-animated">Shah Jan</span>
              </h1>
              <p className="mt-3 text-xl text-muted-foreground h-8">
                {displayText}
                <span className={`${showCursor ? "opacity-100" : "opacity-0"} transition-opacity`}>|</span>
              </p>
              <motion.p variants={itemFadeIn} className="mt-5 max-w-xl text-base text-muted-foreground leading-relaxed">
                I build web platforms, mobile applications, and AI integrations. Clean code, thoughtful design, and practical solutions.
              </motion.p>

              <motion.div variants={itemFadeIn} className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:opacity-90"
                >
                  View Projects <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary"
                >
                  Contact
                </Link>
              </motion.div>

              <motion.div variants={itemFadeIn} className="mt-6 flex justify-center gap-2 md:justify-start">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-foreground hover:bg-secondary"
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </motion.div>

            <motion.div variants={itemFadeIn} className="relative flex-shrink-0">
              <div className="relative h-64 w-64 overflow-hidden rounded-2xl bg-secondary sm:h-80 sm:w-80 float-subtle border border-border">
                {profileImageAvailable ? (
                  <img
                    src={profileImage}
                    alt="Portrait of Shah Jan"
                    className="h-full w-full object-cover"
                    onError={() => setProfileImageAvailable(false)}
                  />
                ) : (
                  <div
                    className="flex h-full w-full items-center justify-center text-6xl font-bold"
                    role="img"
                    aria-label="Profile photo placeholder for Shah Jan"
                  >
                    SJ
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section
        id="education"
        className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        aria-labelledby="education-title"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Education"
            title="Background"
            description="Learning the fundamentals behind every line of code."
          />
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-4 rounded-xl border border-border p-5 sm:flex-row sm:items-center hover-lift bg-secondary/30"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FiBookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">2021 — Present</p>
              <h3 id="education-title" className="text-lg font-semibold text-foreground">
                BS in Computer Science
              </h3>
              <p className="text-sm text-muted-foreground">University of Turbat</p>
            </div>
          </motion.article>
        </div>
      </section>

      <section
        id="projects"
        className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        aria-labelledby="projects-title"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Work"
            title="Selected Projects"
            description="Things I've built and shipped."
          />
          <h2 id="projects-title" className="sr-only">
            Selected projects
          </h2>
          {projectsLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
                <span className="text-sm">Loading projects…</span>
              </div>
            </div>
          ) : projectsError ? (
            <p
              className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 text-sm text-destructive"
              role="alert"
            >
              Projects couldn't be loaded right now. Please try again later or
              visit the{" "}
              <Link className="font-medium underline" to="/projects">
                projects page
              </Link>
              .
            </p>
          ) : projects.length > 0 ? (
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {projects.map((project) => (
                <motion.article
                  key={project._id}
                  variants={itemFadeIn}
                  className="group flex flex-col rounded-xl border border-border p-5 transition-all hover:border-primary/30 hover-lift bg-secondary/30"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <FiCode className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {project.category.replace("-", " / ")}
                  </p>
                  <h3 className="mt-1.5 text-lg font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                    {project.shortDescription}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((technology: string) => (
                      <span
                        key={technology}
                        className="rounded-md bg-primary/10 px-2 py-1 text-xs text-primary"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:opacity-80"
                  >
                    View <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="font-medium text-foreground">
                New work is on the way.
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Visit the projects page to see the full portfolio.
              </p>
              <Link
                to="/projects"
                className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:opacity-80"
              >
                Browse Projects <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section
        id="awards"
        className="scroll-mt-20 border-t border-border py-16 sm:py-20"
        aria-labelledby="awards-title"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Recognition"
            title="Certificates"
            description="Milestones and learning achievements."
          />
          <h2 id="awards-title" className="sr-only">
            Awards and certificates
          </h2>
          {certificatesLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-3 text-muted-foreground">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
                <span className="text-sm">Loading certificates…</span>
              </div>
            </div>
          ) : certificatesError ? (
            <p
              className="rounded-xl border border-destructive/20 bg-destructive/10 p-5 text-sm text-destructive"
              role="alert"
            >
              Certificates couldn't be loaded right now. Please try again later
              or visit the{" "}
              <Link className="font-medium underline" to="/certificates">
                certificates page
              </Link>
              .
            </p>
          ) : certificates.length > 0 ? (
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {certificates.map((certificate) => (
                <motion.article
                  key={certificate._id}
                  variants={itemFadeIn}
                  className="flex gap-4 rounded-xl border border-border p-4 transition-all hover:border-primary/30 hover-lift bg-secondary/30"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FiAward className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-foreground">
                      {certificate.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {certificate.issuer}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {certificate.date}
                    </p>
                    <a
                      href={certificate.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:opacity-80"
                    >
                      View <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="font-medium text-foreground">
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