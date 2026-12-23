import { motion } from "framer-motion";
import MetaTag from "../../components/MetaTag";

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
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              About Me
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
              A brief introduction to my background and professional interests.
            </p>
          </motion.div>
          <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="font-heading text-2xl font-bold">
                Who is Shah Jan?
              </h3>
              <p className="mt-4 text-muted-foreground">
                Shah Jan is a Computer Science student at the University of
                Turbat, interested in building full-stack web platforms, Flutter
                applications, and practical AI-powered solutions.
              </p>
              <div className="mt-6 space-y-4">
                <div className="flex items-center">
                  <span className="w-24 font-semibold">Education:</span>
                  <span>BS in Computer Science</span>
                </div>
                <div className="flex items-center">
                  <span className="w-24 font-semibold">University:</span>
                  <span>University of Turbat</span>
                </div>
                <div className="flex items-center">
                  <span className="w-24 font-semibold">Location:</span>
                  <span>Turbat, Pakistan</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="font-heading text-2xl font-bold">
                Development Journey
              </h3>
              <div className="relative mt-6">
                <div className="absolute left-4 top-0 h-full w-0.5 bg-border" />
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" />
                    <div className="ml-12">
                      <h4 className="font-bold">2021 - Started University</h4>
                      <p className="text-sm text-muted-foreground">
                        Began my Computer Science degree at the University of
                        Turbat.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" />
                    <div className="ml-12">
                      <h4 className="font-bold">
                        2022 - Explored Web Development
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Dived into HTML, CSS, and JavaScript, building my first
                        websites.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" />
                    <div className="ml-12">
                      <h4 className="font-bold">
                        2023 - Mastered React & Node.js
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Focused on full-stack development with the MERN stack.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-primary" />
                    <div className="ml-12">
                      <h4 className="font-bold">2024 - Entered Mobile & AI</h4>
                      <p className="text-sm text-muted-foreground">
                        Started building mobile apps with Flutter and exploring
                        AI integration.
                      </p>
                    </div>
                  </div>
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
