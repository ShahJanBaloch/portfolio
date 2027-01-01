import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { ArrowUpRight, CheckCircle2, Github, Linkedin, MapPin, MessageCircle, Send } from "lucide-react";
import { MetaTag } from "../../components/MetaTag";
import { Section, SectionHeading } from "../../components/ui/Section";
import { Button, ButtonLink } from "../../components/ui/Button";
import { socialLinks } from "../../lib/socials";
import { siteConfig } from "../../lib/site-config";
import { submitContactMessage } from "../../lib/api";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  subject: z.string().min(3, "Please add a short subject."),
  message: z.string().min(10, "Please add at least 10 characters."),
  honeypot: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [status, setStatus] = useState<{
    loading: boolean;
    error: string | null;
    success: boolean;
  }>({ loading: false, error: null, success: false });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    if (data.honeypot) return;
    setStatus({ loading: true, error: null, success: false });
    try {
      await submitContactMessage({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });
      setStatus({ loading: false, error: null, success: true });
      reset();
    } catch (err) {
      setStatus({
        loading: false,
        error: err instanceof Error ? err.message : "Could not send the message.",
        success: false,
      });
    }
  };

  return (
    <>
      <MetaTag
        title="Contact | Shah Jan — Full-Stack, Mobile & AI Engineer"
        description="Get in touch with Shah Jan for collaboration, project discussions or technical inquiries."
        keywords="contact, get in touch, project, hire, collaboration"
      />

      <Section id="contact" className="pt-4 sm:pt-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something."
          description="Tell me about the problem, the product or the collaboration. I reply to everything I read."
        />

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Availability
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="relative flex h-2 w-2" role="status" aria-label="Available">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500" />
                </span>
                <span className="text-sm font-medium text-foreground">
                  {siteConfig.availability}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {siteConfig.location} · {siteConfig.role}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Where to find me
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-secondary/40 p-6">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Good fit for
              </p>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                <li>Full-stack web applications and product platforms</li>
                <li>Mobile apps with Flutter and Dart</li>
                <li>Applied AI, computer vision and LLM integrations</li>
              </ul>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl border border-border bg-card p-5 sm:p-7"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
                  {...register("name")}
                />
                {errors.name ? (
                  <p id="name-error" className="mt-1.5 text-xs text-destructive">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
                  {...register("email")}
                />
                {errors.email ? (
                  <p id="email-error" className="mt-1.5 text-xs text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="What is this about?"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className="mt-2 w-full rounded-lg border border-border bg-secondary/60 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
                {...register("subject")}
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1.5 text-xs text-destructive">
                  {errors.subject.message}
                </p>
              ) : null}
            </div>

            <div className="mt-4">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell me about the project, timeline or what you need."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="mt-2 w-full resize-none rounded-lg border border-border bg-secondary/60 px-4 py-3 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-cyan-500 focus:outline-none"
                {...register("message")}
              />
              {errors.message ? (
                <p id="message-error" className="mt-1.5 text-xs text-destructive">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <input
              type="text"
              aria-hidden="true"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              {...register("honeypot")}
            />

            <Button
              type="submit"
              size="lg"
              className="mt-5 w-full"
              disabled={status.loading}
            >
              {status.loading ? "Sending…" : (
                <>
                  Send message
                  <Send className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>

            {status.success ? (
              <div className="mt-4 flex items-start gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-4 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <p>
                  Message sent successfully. Thank you for reaching out — I'll get
                  back to you as soon as I can.
                </p>
              </div>
            ) : null}

            {status.error ? (
              <div
                role="alert"
                className="mt-4 rounded-lg border border-destructive/25 bg-destructive/5 p-4 text-sm text-destructive"
              >
                {status.error}
              </div>
            ) : null}

            <p className="mt-4 text-center text-xs text-muted-foreground">
              Prefer messaging? Use{" "}
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:opacity-70"
              >
                WhatsApp
              </a>
              .
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}

export default Contact;