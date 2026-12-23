import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import axios from 'axios';
import MetaTag from '../../components/MetaTag';

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        const response = await axios.get('/api/certificates');
        setCertificates(response.data.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCertificates();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <section id="certificates" className="py-24">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Certificates & Awards</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            A collection of my certifications and professional recognitions.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {certificates.length > 0 ? (
            certificates.map((cert) => (
              <div key={cert._id} className="bg-secondary/50 rounded-lg overflow-hidden group">
                <img src={cert.imageUrl} alt={cert.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold font-heading">{cert.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Issued by {cert.issuer} on {new Date(cert.issueDate).toLocaleDateString()}</p>
                  {cert.verificationUrl && (
                    <a href={cert.verificationUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-primary hover:underline">
                      Verify Certificate
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-muted-foreground">
              <p>No certificates to display at the moment. Please check back later.</p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;