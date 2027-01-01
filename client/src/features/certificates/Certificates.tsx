import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
import type { Certificate } from "shared";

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

const Certificates = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await axios.get("/api/certificates");
        setCertificates(response.data.data as Certificate[]);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch certificates",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  if (loading) {
    return (
      <section id="certificates" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Recognitions
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Certificates & Awards
            </h2>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              A collection of my certifications and professional recognitions.
            </p>
          </div>
          <div className="flex items-center justify-center py-12">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
              <span className="text-sm">Loading certificates…</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="certificates" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Recognitions
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Certificates & Awards
            </h2>
          </div>
          <div className="mx-auto max-w-md rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-center">
            <p className="text-sm text-destructive">{error}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <MetaTag
        title="Certificates - Shah Jan"
        description="A collection of Shah Jan's certifications and professional recognitions."
        keywords="certificates, awards, recognition, professional, development"
      />
      <section id="certificates" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-10 text-center"
          >
            <p className="mb-2 text-xs font-medium uppercase tracking-widest text-primary">
              Recognitions
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Certificates & Awards
            </h2>
            <p className="mt-3 text-base text-muted-foreground max-w-2xl mx-auto">
              A collection of my certifications and professional recognitions.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {certificates.length > 0 ? (
              certificates.map((cert) => (
                <motion.article
                  key={cert._id}
                  variants={itemFadeIn}
                  whileHover={{ y: -3 }}
                  className="group overflow-hidden rounded-xl border border-border bg-secondary/30 transition-all duration-300 hover:border-primary/30 hover-lift"
                >
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={cert.imageUrl}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-foreground">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Issued by {cert.issuer} on{" "}
                      {new Date(cert.issueDate).toLocaleDateString()}
                    </p>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
                      >
                        Verify Certificate
                      </a>
                    )}
                  </div>
                </motion.article>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <p className="text-sm">
                  No certificates to display at the moment. Please check back
                  later.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Certificates;