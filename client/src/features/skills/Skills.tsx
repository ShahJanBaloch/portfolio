import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
import {
  DiHtml5,
  DiCss3,
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiGit,
  DiGithubBadge,
  DiDotnet,
} from "react-icons/di";
import {
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
  SiFastapi,
  SiDjango,
  SiFlutter,
  SiDart,
  SiMysql,
  SiPostgresql,
  SiSupabase,
  SiOpencv,
  SiVercel,
  SiArduino,
} from "react-icons/si";
import type { Skill } from "shared";

const iconMap: Record<string, JSX.Element | null> = {
  HTML: <DiHtml5 />,
  CSS: <DiCss3 />,
  "Tailwind CSS": <SiTailwindcss />,
  JavaScript: <DiJavascript1 />,
  TypeScript: <SiTypescript />,
  React: <DiReact />,
  "Vue.js": <SiVuedotjs />,
  "Node.js": <DiNodejs />,
  "Express.js": <DiNodejs />,
  FastAPI: <SiFastapi />,
  Django: <SiDjango />,
  "ASP.NET Core": <DiDotnet />,
  Flutter: <SiFlutter />,
  Dart: <SiDart />,
  MongoDB: <DiMongodb />,
  MySQL: <SiMysql />,
  PostgreSQL: <SiPostgresql />,
  Supabase: <SiSupabase />,
  "LLM/RAG": null,
  "Vector Search": null,
  "Agentic Workflows": null,
  OpenCV: <SiOpencv />,
  Git: <DiGit />,
  GitHub: <DiGithubBadge />,
  Vercel: <SiVercel />,
  Arduino: <SiArduino />,
};

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Mobile",
  "Data",
  "AI",
  "Tools",
];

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

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [filteredSkills, setFilteredSkills] = useState<Skill[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get("/api/skills");
        const skillData = response.data.data as Skill[];
        setSkills(skillData);
        setFilteredSkills(skillData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch skills");
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const handleFilter = (category: string) => {
    setActiveCategory(category);
    if (category === "All") {
      setFilteredSkills(skills);
    } else {
      setFilteredSkills(skills.filter((skill) => skill.category === category));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
          <span className="text-sm">Loading skills…</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive m-6" role="alert">
        {error}
      </div>
    );
  }

  return (
    <>
      <MetaTag
        title="Skills - Shah Jan"
        description="A list of Shah Jan's technical skills and toolkit."
        keywords="skills, toolkit, frontend, backend, mobile, data, ai, tools"
      />
      <section id="skills" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-10 text-center"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Toolkit
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Skills
            </h2>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              The tools and technologies I use to build things.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-10 flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilter(category)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {filteredSkills.map((skill) => (
              <motion.article
                key={skill.name}
                variants={itemFadeIn}
                whileHover={{ y: -3 }}
                className="flex flex-col items-center rounded-xl border border-border bg-secondary/30 p-5 text-center transition-all duration-300 hover:border-primary/30 hover-lift"
              >
                <div className="mb-3 text-3xl text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                  {iconMap[skill.name] || <div className="h-8 w-8" />}
                </div>
                <h4 className="text-sm font-medium text-foreground">
                  {skill.name}
                </h4>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Skills;