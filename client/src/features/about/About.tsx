import { motion } from "framer-motion";
import MetaTag from "../../components/MetaTag";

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

const timelineItem = (i: number) => ({
  hidden: { opacity: 0, x: -16 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.1,
      ease: "easeOut",
    },
  },
});

const About = () => {
  const timelineItems = [
    {
      year: "2021 — Started University",
      description:
        "Began my Computer Science degree at the University of Turbat.",
    },
    {
      year: "2022 — Explored Web Development",
      description:
        "Dived into HTML, CSS, and JavaScript, building my first websites.",
    },
    {
      year: "2023 — Mastered React & Node.js",
      description: "Focused on full-stack development with the MERN stack.",
    },
    {
      year: "2024 — Entered Mobile & AI",
      description:
        "Started building mobile apps with Flutter and exploring AI integration.",
    },
  ];

  return (
    <>
      <MetaTag
        title="About | Shah Jan — Full-Stack, Mobile & AI Engineer"
        description="Shah Jan — Full-Stack, Mobile & AI Engineer. BS Computer Science, University of Turbat. Technical interests include React, TypeScript, Node.js, Flutter, and applied AI."
        keywords="about, background, education, journey, shah jan, full-stack, mobile engineer, AI engineer"
      />
      <section id="about" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-12 text-center"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Background
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              About Me
            </h2>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              A brief introduction to my background and professional interests.
            </p>
          </motion.div>

          <div className="grid gap-12 md:grid-cols-2">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="space-y-6"
            >
              <motion.div variants={itemFadeIn}>
                <h3 className="text-xl font-bold tracking-tight text-foreground">
                  Who is Shah Jan?
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  I'm Shah Jan, a Full-Stack, Mobile & AI Engineer based in Turbat, Balochistan, Pakistan, and a BS Computer Science student at the University of Turbat. I design and implement end-to-end software solutions — from React and TypeScript frontends to Node.js and Python backends, from Flutter mobile experiences to applied AI systems with LLMs, RAG pipelines, and vector embeddings. I focus on building production-ready applications that solve real problems with clear architecture and maintainable code.
                </p>
              </motion.div>

              <motion.div variants={itemFadeIn} className="rounded-xl border border-border bg-secondary/30 p-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">Education</span>
                  <span className="text-muted-foreground">BS in Computer Science</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">University</span>
                  <span className="text-muted-foreground">University of Turbat</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">Location</span>
                  <span className="text-muted-foreground">Turbat, Pakistan</span>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
            >
              <h3 className="text-xl font-bold tracking-tight text-foreground mb-6">
                Development Journey
              </h3>
              <div className="relative">
                <motion.div
                  initial={{ scaleY: 0, opacity: 0 }}
                  whileInView={{ scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
                  style={{ originY: 0 }}
                  className="absolute left-4 top-0 h-full w-0.5 bg-border"
                />
                <div className="space-y-6">
                  {timelineItems.map((item, i) => (
                    <motion.div
                      key={item.year}
                      custom={i}
                      variants={timelineItem(i)}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.25 + i * 0.1 }}
                        className="absolute left-4 top-1.5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-primary"
                      />
                      <div className="ml-10">
                        <h4 className="text-sm font-semibold text-foreground">
                          {item.year}
                        </h4>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;