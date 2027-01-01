import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GraduationCap, Layers, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import profileImage from "../../../profile images/Shah Jan Profile Pic.jpg";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { Reveal } from "../../components/ui/Reveal";
import { ButtonLink } from "../../components/ui/Button";
import { TechBadge } from "../../components/ui/Badge";
import { siteConfig } from "../../lib/site-config";

const timeline = [
  {
    year: "2021",
    title: "Started Computer Science",
    body: "Began a BS in Computer Science at the University of Turbat.",
  },
  {
    year: "2022",
    title: "Web foundations",
    body: "HTML, CSS and JavaScript; first responsive pages and a university portal.",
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

const interests = [
  "Full-stack web development",
  "Mobile applications with Flutter",
  "Applied AI and computer vision",
  "Prompt engineering and AI communication",
  "Clean architecture and maintainable code",
  "Opportunity platforms for underserved communities",
];

const principles = [
  {
    title: "Start from the problem",
    body: "Define the user and the constraint before writing code. Most bugs are requirements discovered late.",
  },
  {
    title: "Ship in small steps",
    body: "Working software in production beats a perfect plan. Iterate with feedback.",
  },
  {
    title: "Keep it readable",
    body: "Code is read far more than it is written. Naming and structure matter more than cleverness.",
  },
  {
    title: "Document the why",
    body: "Decisions, trade-offs and setup steps live next to the code so the next developer — including future me — can move fast.",
  },
];

export function About() {
  return (
    <>
      <MetaTag
        title="About | Shah Jan — Full-Stack, Mobile & AI Engineer"
        description="Background, education and development journey of Shah Jan, full-stack, mobile and AI engineer based in Turbat, Pakistan."
        keywords="about, background, education, journey, shah jan, full-stack, mobile engineer, AI engineer"
      />

      <Section id="about-hero" className="pt-4 sm:pt-8">
        <div className="grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-700 dark:text-cyan-400">
              About
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Engineering with a regional focus.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              I'm Shah Jan, a full-stack, mobile and AI engineer based in
              Turbat, Pakistan, and a BS Computer Science student at the
              University of Turbat. I build web platforms, mobile products and
              applied AI systems that solve real problems for real users.
            </p>
          </div>
          <div className="flex items-end gap-6">
            <div className="aspect-[4/5] w-40 overflow-hidden rounded-2xl border border-border bg-secondary sm:w-48">
              <img
                src={profileImage}
                alt="Portrait of Shah Jan"
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
            <dl className="flex-1 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Education</dt>
                  <dd className="font-medium text-foreground">
                    BS Computer Science
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Location</dt>
                  <dd className="font-medium text-foreground">
                    Turbat, Pakistan
                  </dd>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Code2 className="h-4 w-4 text-cyan-700 dark:text-cyan-400" aria-hidden="true" />
                <div>
                  <dt className="text-muted-foreground">Focus</dt>
                  <dd className="font-medium text-foreground">
                    Web · Mobile · AI
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      </Section>

      <Section id="about-body" className="border-t border-border">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Background"
              title="Who I am."
              description="A brief introduction to my background and professional interests."
            />
            <div className="space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I'm Shah Jan, a full-stack, mobile and AI engineer based in
                Turbat, Balochistan, Pakistan, and a BS Computer Science student
                at the University of Turbat. I design and implement end-to-end
                software solutions — from React and TypeScript frontends to
                Node.js and Python backends, from Flutter mobile experiences to
                applied AI systems with computer vision.
              </p>
              <p>
                My work is grounded in the region I come from. Projects like DTAN
                (a marketplace for Balochi artisans) and Baloch-RAAHNUMA (an
                opportunities platform for Balochistan youth) exist because I
                wanted the technology to serve the people around me, not just
                showcase skills.
              </p>
              <p>
                I focus on building production-ready applications with clear
                architecture and maintainable code, and on learning in public
                through open-source repositories.
              </p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="Approach"
              title="How I work."
              description="A few principles I keep returning to."
            />
            <div className="space-y-4">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="journey" className="border-t border-border bg-secondary/30">
        <SectionHeading
          eyebrow="Journey"
          title="Development timeline."
          description="How the focus has moved from fundamentals to products."
        />
        <ol className="relative border-l border-border pl-6 sm:pl-8">
          {timeline.map((item) => (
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

      <Section id="interests" className="border-t border-border">
        <SectionHeading
          eyebrow="Interests"
          title="Areas of study and practice."
          description="Research categories I am actively exploring — described as interests, not claims of expertise."
        />
        <div className="flex flex-wrap gap-2">
          {interests.map((interest) => (
            <TechBadge key={interest}>{interest}</TechBadge>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink to="/skills" variant="outline" size="sm">
            See the full toolkit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>

      <Section id="about-cta" className="border-t border-border">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Want to know more?
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              The projects page has the full record of what I've shipped.
            </p>
          </div>
          <ButtonLink to="/projects" size="sm">
            View projects
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}

export default About;