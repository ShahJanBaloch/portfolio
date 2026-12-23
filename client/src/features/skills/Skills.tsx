import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import axios from 'axios';
import MetaTag from '../../components/MetaTag';

const categories = ['All', 'Frontend', 'Backend', 'Mobile', 'Data', 'AI', 'Tools'];

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [filteredSkills, setFilteredSkills] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await axios.get('/api/skills');
        setSkills(response.data.data);
        setFilteredSkills(response.data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === 'All') {
      setFilteredSkills(skills);
    } else {
      setFilteredSkills(skills.filter((skill) => skill.category === category));
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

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
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Skills & Toolkit</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            The tools and technologies I use to build things.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex justify-center flex-wrap gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleFilter(category)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8"
        >
import { DiHtml5, DiCss3, DiJavascript1, DiReact, DiNodejs, DiMongodb, DiGit, DiGithubBadge } from 'react-icons/di';
import { SiTailwindcss, SiTypescript, SiVuedotjs, SiFastapi, SiDjango, SiAspnet, SiFlutter, SiDart, SiMysql, SiPostgresql, SiSupabase, SiOpencv, SiVercel, SiArduino } from 'react-icons/si';

const iconMap = {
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
  "ASP.NET Core": <SiAspnet />,
  Flutter: <SiFlutter />,
  Dart: <SiDart />,
  MongoDB: <DiMongodb />,
  MySQL: <SiMysql />,
  PostgreSQL: <SiPostgresql />,
  Supabase: <SiSupabase />,
  "LLM/RAG": null, // No specific icon
  "Vector Search": null, // No specific icon
  "Agentic Workflows": null, // No specific icon
  OpenCV: <SiOpencv />,
  Git: <DiGit />,
  GitHub: <DiGithubBadge />,
  Vercel: <SiVercel />,
  Arduino: <SiArduino />,
};

// ... (rest of the component)

          {filteredSkills.map((skill) => (
            <div key={skill.name} className="flex flex-col items-center text-center p-4 rounded-lg bg-secondary/50">
              <div className="text-4xl mb-2">{iconMap[skill.name] || <div className="w-8 h-8" />}</div>
              <h4 className="font-semibold">{skill.name}</h4>
            </div>
          ))}
      </div>
    </section>
  );
};

export default Skills;