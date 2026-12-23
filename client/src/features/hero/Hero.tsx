import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import MetaTag from '../../components/MetaTag';

const titles = ['Full-Stack Engineer', 'Flutter Developer', 'AI Integrator'];

const Hero = () => {
  return (
    <>
      <MetaTag
        title="Shah Jan - Full-Stack Engineer"
        description="Shah Jan is a full-stack engineer, Flutter developer, and AI integrator."
        keywords="full-stack, flutter, ai, engineer, developer"
      />
      <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500 pb-4"
        >
          Shah Jan
        </motion.h1>
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const titles = ['Full-Stack Engineer', 'Flutter Developer', 'AI Integrator'];

// ... (imports)

const Hero = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-5xl md:text-7xl font-bold font-heading bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-500 pb-4"
        >
          Shah Jan
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg md:text-2xl font-medium text-foreground h-8"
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
          className="mt-6 max-w-2xl mx-auto text-muted-foreground"
        >
          A passionate and creative developer focused on building beautiful and functional applications.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link
            to="/projects"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          >
            View Projects <FiArrowRight className="ml-2" />
          </Link>
          <a
            href="#"
            className="inline-flex items-center justify-center px-6 py-3 border border-border text-base font-medium rounded-md text-foreground bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
          >
            Download CV <FiDownload className="ml-2" />
          </a>
          <a
            href="https://github.com/ShahJanBaloch"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 border border-border text-base font-medium rounded-md text-foreground bg-secondary hover:bg-secondary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-secondary"
          >
            <FiGithub className="mr-2" /> GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;