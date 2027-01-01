import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { useTypewriter } from "../../hooks/useTypewriter";
import profileImage from "../../../../profile images/Shah Jan Profile Pic.jpg";
import { MetaTag } from "../../components/MetaTag";
import { ButtonLink } from "../../components/ui/Button";
import { StatusDot } from "../../components/ui/Badge";
import { socialLinks } from "../../lib/socials";
import { siteConfig } from "../../lib/site-config";

const phrases = ["Full-Stack Engineer", "Mobile Developer", "AI Systems Builder"];

export function Hero() {
  const { displayText, showCursor } = useTypewriter({
    phrases,
    typingSpeed: 75,
    deletingSpeed: 40,
    pauseDuration: 1600,
  });

  return (
    <>
      <MetaTag
        title="Shah Jan | Full-Stack, Mobile & AI Engineer"
        description={siteConfig.description}
        keywords="Shah Jan, full-stack engineer, mobile developer, AI engineer, React, TypeScript, Flutter, portfolio"
      />

      <section
        id="home"
        aria-labelledby="home-title"
        className="relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl dark:bg-cyan-500/15"
        />

        <div className="relative mx-auto max-w-content px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
                <StatusDot />
                <span>{siteConfig.availability}</span>
                <span aria-hidden="true" className="text-border">
                  ·
                </span>
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </div>

              <h1
                id="home-title"
                className="mt-7 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
              >
                Shah Jan
              </h1>

              <p className="mt-4 flex min-h-[2rem] items-center text-xl text-muted-foreground sm:text-2xl">
                <span className="text-cyan-700 dark:text-cyan-400">
                  {displayText}
                </span>
                <span
                  aria-hidden="true"
                  className={`ml-1 inline-block w-px bg-cyan-700 transition-opacity dark:bg-cyan-400 ${
                    showCursor ? "opacity-100" : "opacity-0"
                  }`}
                >
                  &nbsp;
                </span>
              </p>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
              >
                I design and build web platforms, mobile applications and
                applied AI systems — from React frontends and Node.js services to
                Flutter apps and computer-vision pipelines. Clean architecture,
                readable code, shipped work.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <ButtonLink to="/projects" size="lg">
                  View work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink to="/contact" variant="outline" size="lg">
                  Get in touch
                </ButtonLink>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex items-center gap-1.5"
              >
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-auto w-full max-w-sm lg:max-w-none"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-secondary">
                <img
                  src={profileImage}
                  alt="Portrait of Shah Jan"
                  className="h-full w-full object-cover"
                  loading="eager"
                  decoding="async"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 ring-1 ring-inset ring-black/10 dark:ring-white/10"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card/90 px-4 py-3 text-sm shadow-lg backdrop-blur">
                <p className="font-medium text-foreground">BS Computer Science</p>
                <p className="text-xs text-muted-foreground">
                  University of Turbat
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Hero;