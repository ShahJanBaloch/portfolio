import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import MetaTag from "../../components/MetaTag";
import type { Certificate } from "shared";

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

  if (loading) return (
    <section id="certificates" className="py-24">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Certificates & Awards</h2>
          <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">A collection of my certifications and professional recognitions.</p>
        </div>
        <div className="mt-12 flex items-center justify-center py-12">
          <div className="flex items-center gap-3 text-muted-foreground">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-border border-t-primary"></div>
            <span>Loading certificates...</span>
          </div>
        </div>
      </div>
    </section>
  );
  if (error) return (
    <section id="certificates" className="py-24">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Certificates & Awards</h2>
        </div>
        <div className="mt-12 mx-auto max-w-md rounded-xl border border-destructive/20 bg-destructive/10 p-6 text-center">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      </div>
    </section>
  );

  return (
    <>
      <MetaTag
        title="Certificates - Shah Jan"
        description="A collection of Shah Jan's certifications and professional recognitions."
        keywords="certificates, awards, recognition, professional, development"
      />
      <section id="certificates" className="py-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Certificates & Awards
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
              A collection of my certifications and professional recognitions.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
          >
            {certificates.length > 0 ? (
              certificates.map((cert) => (
                <div
                  key={cert._id}
                  className="group overflow-hidden rounded-lg bg-secondary/50"
                >
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Issued by {cert.issuer} on{" "}
                      {new Date(cert.issueDate).toLocaleDateString()}
                    </p>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block font-semibold text-primary hover:underline"
                      >
                        Verify Certificate
                      </a>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center text-muted-foreground">
                <p>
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