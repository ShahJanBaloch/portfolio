import { Award, Calendar, ExternalLink, FileText } from "lucide-react";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { LoadingState, ErrorState, EmptyState } from "../../components/ui/States";
import { useCertificates } from "../../hooks/useCertificates";
import { cn } from "../../lib/utils";

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
  });
}

export function Certificates() {
  const { certificates, loading, error, reload } = useCertificates();

  return (
    <>
      <MetaTag
        title="Certificates | Shah Jan"
        description="Certificates and training programs completed by Shah Jan."
        keywords="certificates, awards, recognition, professional, development"
      />

      <Section id="certificates" className="pt-4 sm:pt-8">
        <SectionHeading
          eyebrow="Recognition"
          title="Certificates & training."
          description="Formal programs and credentials, added as they are completed."
        />

        {loading ? (
          <LoadingState label="Loading certificates…" />
        ) : error ? (
          <ErrorState title="Certificates unavailable" description={error} onRetry={reload} />
        ) : certificates.length === 0 ? (
          <EmptyState
            icon={Award}
            title="No certificates published yet"
            description="Certificates are added through the admin dashboard and appear here once published. In the meantime, the projects page is the strongest signal of the work."
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <article
                key={certificate._id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-cyan-500/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-secondary">
                  {certificate.imageUrl ? (
                    <img
                      src={certificate.imageUrl}
                      alt={certificate.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center bg-gradient-to-br from-cyan-500/10 to-violet-500/10"
                    >
                      <FileText className="h-10 w-10 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {certificate.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Issued by {certificate.issuer}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{formatDate(certificate.issueDate)}</span>
                  </div>
                  {certificate.description ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {certificate.description}
                    </p>
                  ) : null}
                  {certificate.verificationUrl ? (
                    <a
                      href={certificate.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
                    >
                      Verify certificate
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

export default Certificates;