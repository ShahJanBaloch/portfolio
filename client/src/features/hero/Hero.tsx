import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiGithub } from "react-icons/fi";
import { Link } from "react-router-dom";
import MetaTag from "../../components/MetaTag";
import { useTypewriter } from "../../hooks/useTypewriter";

const titles = ["Full-Stack Engineer", "Flutter Developer", "AI Integrator"];

const Hero = () => {
  const { displayText } = useTypewriter(titles, {
    typingSpeed: 80,
    deletingSpeed: 40,
    pauseDuration: 2000,
  });

  return (
    <>
      <MetaTag
        title="Shah Jan - Full-Stack Engineer"
        description="Shah Jan is a full-stack engineer, Flutter developer, and AI integrator."
        keywords="full-stack, flutter, ai, engineer, developer"
      />
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden text-center">
        <div className="bg-grid-pattern absolute inset-0 opacity-5" />
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-cyan-500 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-violet-500 blur-3xl" />
        </motion.div>
        <div className="relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="animate-gradient bg-gradient-to-r from-cyan-400 via-violet-500 to-cyan-400 bg-[length:200%_auto] bg-clip-text pb-4 font-heading text-5xl font-bold text-transparent md:text-7xl"
          >
            Shah Jan
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 h-8 text-lg font-medium text-foreground md:text-2xl"
          >
            <span>{displayText}</span>
            <span className="animate-blink ml-1 inline-block w-0.5 bg-foreground" />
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
              className="inline-flex items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              View Projects <FiArrowRight className="ml-2" />
            </Link>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-md border border-border bg-secondary px-6 py-3 text-base font-medium text-foreground transition-all duration-300 hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
            >
              Download CV <FiDownload className="ml-2" />
            </a>
            <a
              href="https://github.com/ShahJanBaloch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-secondary px-6 py-3 text-base font-medium text-foreground transition-all duration-300 hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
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
