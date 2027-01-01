import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { useState } from "react";
import { FiGithub } from "react-icons/fi";
import MetaTag from "../../components/MetaTag";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
  honeypot: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [formState, setFormState] = useState<{
    loading: boolean;
    error: string | null;
    success: boolean;
  }>({
    loading: false,
    error: null,
    success: false,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    if (data.honeypot) return;

    setFormState({ loading: true, error: null, success: false });

    try {
      await axios.post("/api/contact", data);
      setFormState({ loading: false, error: null, success: true });
      reset();
    } catch (err) {
      setFormState({
        loading: false,
        error: "Failed to send message. Please try again later.",
        success: false,
      });
    }
  };

  return (
    <>
      <MetaTag
        title="Contact | Shah Jan — Full-Stack, Mobile & AI Engineer"
        description="Get in touch with Shah Jan for collaboration, project discussions, or technical inquiries. I'm open to discussing full-stack, mobile, and AI engineering opportunities."
        keywords="contact, get in touch, project, hire, shah jan, collaboration, full-stack engineer"
      />
      <section id="contact" className="py-24">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl">
              Get In Touch
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-muted-foreground">
              I'm open to discussing collaboration opportunities, technical consulting, or interesting project ideas. Whether you're looking for a full-stack engineer, exploring mobile application development, or interested in applied AI integrations, feel free to reach out.
            </p>
          </motion.div>

          <div className="mx-auto mt-12 max-w-lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="name" className="sr-only">
                  Name
                </label>
                <input
                  {...register("name")}
                  id="name"
                  placeholder="Your name"
                  className="input-base"
                />
                {errors.name && (
                  <p className="mt-1.5 text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="sr-only">
                  Email
                </label>
                <input
                  {...register("email")}
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="input-base"
                />
                {errors.email && (
                  <p className="mt-1.5 text-sm text-destructive">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="subject" className="sr-only">
                  Subject
                </label>
                <input
                  {...register("subject")}
                  id="subject"
                  placeholder="What's this about?"
                  className="input-base"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-sm text-destructive">
                    {errors.subject.message}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  {...register("message")}
                  id="message"
                  rows={5}
                  placeholder="Your message..."
                  className="input-base resize-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-sm text-destructive">
                    {errors.message.message}
                  </p>
                )}
              </div>
              <input
                type="text"
                {...register("honeypot")}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />
              <button
                type="submit"
                disabled={formState.loading}
                className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 disabled:opacity-50"
              >
                {formState.loading ? "Sending..." : "Send Message"}
              </button>
              {formState.success && (
                <div className="rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-center">
                  <p className="text-sm text-green-500">
                    Message sent successfully! I'll get back to you soon.
                  </p>
                </div>
              )}
              {formState.error && (
                <div className="rounded-lg border border-destructive/20 bg-destructive/10 p-4 text-center">
                  <p className="text-sm text-destructive">
                    {formState.error}
                  </p>
                </div>
              )}
            </form>
          </div>

          <div className="mx-auto mt-16 flex justify-center">
            <a
              href="https://github.com/shah-jan"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
            >
              <FiGithub className="h-5 w-5" />
              <span>Find me on GitHub</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;