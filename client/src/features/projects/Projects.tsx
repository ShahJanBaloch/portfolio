import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";
import type { Project } from "shared";

const categories = ["All", "Web", "Mobile", "AI/IoT"];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get("/api/projects");
        const projectData = response.data.data as Project[];
        setProjects(projectData);
        setFilteredProjects(projectData);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch projects",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const handleFilter = (category: string) => {
    setActiveCategory(category);
    if (category === "All") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(
        projects.filter((project) => project.category === category),
      );
    }
  };

  if (loading) {
    return (
      <>
        <MetaTag
          title="Projects - Shah Jan"
          description="A selection of Shah Jan's work, from web apps to mobile solutions."
          keywords="projects, web, mobile, ai, iot, portfolio"
        />
        <section id="projects" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-sm text-muted-foreground" role="status">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
              Loading projects…
            </div>
          </div>
        </section>
      </>
    );
  }

  if (error) {
    return (
      <>
        <MetaTag
          title="Projects - Shah Jan"
          description="A selection of Shah Jan's work, from web apps to mobile solutions."
          keywords="projects, web, mobile, ai, iot, portfolio"
        />
        <section id="projects" className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-sm text-destructive"
              role="alert"
            >
              {error}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <MetaTag
        title="Projects - Shah Jan"
        description="A selection of Shah Jan's work, from web apps to mobile solutions."
        keywords="projects, web, mobile, ai, iot, portfolio"
      />
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground">
              Work
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Selected Projects
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Things I've built and shipped.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-wrap justify-center gap-2"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleFilter(category)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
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
            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.slug}
                variants={itemVariants}
                className="group flex flex-col overflow-hidden rounded-xl border border-border transition-all hover:border-foreground/20 hover-lift"
              >
                <img
                  src={project.thumbnail}
                  alt={project.name}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-muted-foreground">
                    {project.category.replace("-", " / ")}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {project.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech: string) => (
                      <span
                        key={tech}
                        className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground hover:opacity-80"
                    >
                      View Details <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Projects;