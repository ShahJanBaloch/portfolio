import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { FiArrowRight, FiDownload, FiGithub } from "react-icons/fi";
import { Link } from "react-router-dom";
import MetaTag from "../../components/MetaTag";

const titles = ["Full-Stack Engineer", "Flutter Developer", "AI Integrator"];

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  return (
    <>
      <MetaTag
        title="Shah Jan - Full-Stack Engineer"
        description="Shah Jan is a full-stack engineer, Flutter developer, and AI integrator."
        keywords="full-stack, flutter, ai, engineer, developer"
      />
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden text-center">
        <div className="bg-grid-pattern absolute inset-0 opacity-5" />
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text pb-4 font-heading text-5xl font-bold text-transparent md:text-7xl"
          >
            Shah Jan
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 h-8 text-lg font-medium text-foreground md:text-2xl"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={titles[index]}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute left-1/2 -translate-x-1/2"
              >
                {titles[index]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mx-auto mt-6 max-w-2xl text-muted-foreground"
          >
            A passionate and creative developer focused on building beautiful
            and functional applications.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              View Projects <FiArrowRight className="ml-2" />
            </Link>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md border border-border bg-secondary px-6 py-3 text-base font-medium text-foreground hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
            >
              Download CV <FiDownload className="ml-2" />
            </a>
            <a
              href="https://github.com/ShahJanBaloch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-secondary px-6 py-3 text-base font-medium text-foreground hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
            >
              <FiGithub className="mr-2" /> GitHub
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Hero;
