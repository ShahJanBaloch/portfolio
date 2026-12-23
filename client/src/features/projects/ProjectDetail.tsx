import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";
import type { Project } from "shared";

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await axios.get(`/api/projects/${slug}`);
        setProject(response.data.data as Project);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch project",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!project) return <div>Project not found</div>;

  return (
    <>
      <MetaTag
        title={`${project.name} - Shah Jan`}
        description={project.summary}
        keywords={project.technologies.join(", ")}
      />
      <section className="py-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={project.thumbnail}
              alt={project.name}
              className="h-96 w-full rounded-lg object-cover"
            />
            <h1 className="mt-8 font-heading text-4xl font-bold md:text-5xl">
              {project.name}
            </h1>
            <div className="mt-4 flex flex-wrap gap-4">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <FiGithub /> GitHub
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground"
                >
                  <FiExternalLink /> Live Demo
                </a>
              )}
            </div>
          </motion.div>

          <div className="mt-12 grid gap-12 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:col-span-2"
            >
              <h2 className="font-heading text-2xl font-bold">
                About the Project
              </h2>
              <div className="mt-4 space-y-4 text-muted-foreground">
                <p>
                  <strong>Problem:</strong> {project.problem}
                </p>
                <p>
                  <strong>Solution:</strong> {project.solution}
                </p>
              </div>
              <h3 className="mt-8 font-heading text-xl font-bold">Features</h3>
              <ul className="mt-4 list-inside list-disc space-y-2 text-muted-foreground">
                {project.features.map((feature: string, index: number) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h2 className="font-heading text-2xl font-bold">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech: string) => (
                  <span
                    key={tech}
                    className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="font-semibold text-primary hover:underline"
            >
              &larr; Back to Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetail;
