import { motion } from 'framer-motion';
import MetaTag from '../../components/MetaTag';

const About = () => {
  return (
    <>
      <MetaTag
        title="About Shah Jan"
        description="Learn about Shah Jan's background, education, and development journey."
        keywords="about, background, education, journey, shah jan"
      />
      <section id="about" className="py-24">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading">About Me</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            A brief introduction to my background and professional interests.
          </p>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold font-heading">Who is Shah Jan?</h3>
            <p className="mt-4 text-muted-foreground">
              Shah Jan is a Computer Science student at the University of Turbat, interested in building full-stack web platforms, Flutter applications, and practical AI-powered solutions.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center">
                <span className="font-semibold w-24">Education:</span>
                <span>BS in Computer Science</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold w-24">University:</span>
                <span>University of Turbat</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold w-24">Location:</span>
                <span>Turbat, Pakistan</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold font-heading">Development Journey</h3>
            <div className="relative mt-6">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-border" />
              <div className="space-y-8">
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full" />
                  <div className="ml-12">
                    <h4 className="font-bold">2021 - Started University</h4>
                    <p className="text-sm text-muted-foreground">Began my Computer Science degree at the University of Turbat.</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full" />
                  <div className="ml-12">
                    <h4 className="font-bold">2022 - Explored Web Development</h4>
                    <p className="text-sm text-muted-foreground">Dived into HTML, CSS, and JavaScript, building my first websites.</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full" />
                  <div className="ml-12">
                    <h4 className="font-bold">2023 - Mastered React & Node.js</h4>
                    <p className="text-sm text-muted-foreground">Focused on full-stack development with the MERN stack.</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full" />
                  <div className="ml-12">
                    <h4 className="font-bold">2024 - Entered Mobile & AI</h4>
                    <p className="text-sm text-muted-foreground">Started building mobile apps with Flutter and exploring AI integration.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;