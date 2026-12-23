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

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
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

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      <MetaTag
        title="Skills - Shah Jan"
        description="A list of Shah Jan's technical skills and toolkit."
        keywords="skills, toolkit, frontend, backend, mobile, data, ai, tools"
      />
      <section id="skills" className="py-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Skills & Toolkit
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
              The tools and technologies I use to build things.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilter(category)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-all duration-200 hover:scale-105 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6"
          >
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex flex-col items-center rounded-lg bg-secondary/50 p-4 text-center transition-all duration-300"
              >
                <div className="mb-2 text-4xl transition-transform duration-300 group-hover:scale-110">
                  {iconMap[skill.name] || <div className="h-8 w-8" />}
                </div>
                <h4 className="font-semibold">{skill.name}</h4>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Skills;
