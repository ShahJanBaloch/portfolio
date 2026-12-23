import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import axios from 'axios';
import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  honeypot: z.string().optional(),
});

const Contact = () => {
  const [formState, setFormState] = useState({ loading: false, error: null, success: false });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data) => {
    if (data.honeypot) return; // SPAM!

    setFormState({ loading: true, error: null, success: false });

    try {
      await axios.post('/api/contact', data);
      setFormState({ loading: false, error: null, success: true });
      reset();
    } catch (err) {
      setFormState({ loading: false, error: 'Failed to send message. Please try again later.', success: false });
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Get In Touch</h2>
          <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            Have a project in mind or just want to say hi? Feel free to reach out.
          </p>
        </motion.div>

        <div className="mt-12 max-w-lg mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="name" className="sr-only">Name</label>
              <input {...register('name')} id="name" placeholder="Name" className="w-full px-4 py-3 rounded-md bg-secondary text-foreground focus:ring-primary" />
              {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input {...register('email')} id="email" placeholder="Email" className="w-full px-4 py-3 rounded-md bg-secondary text-foreground focus:ring-primary" />
              {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div>
              <label htmlFor="subject" className="sr-only">Subject</label>
              <input {...register('subject')} id="subject" placeholder="Subject" className="w-full px-4 py-3 rounded-md bg-secondary text-foreground focus:ring-primary" />
              {errors.subject && <p className="mt-1 text-sm text-destructive">{errors.subject.message}</p>}
            </div>
            <div>
              <label htmlFor="message" className="sr-only">Message</label>
              <textarea {...register('message')} id="message" placeholder="Message" rows={5} className="w-full px-4 py-3 rounded-md bg-secondary text-foreground focus:ring-primary" />
              {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>}
            </div>
            <input type="text" {...register('honeypot')} className="hidden" />
            <div>
              <button type="submit" disabled={formState.loading} className="w-full px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold hover:bg-primary/90 disabled:bg-primary/50">
                {formState.loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
            {formState.success && <p className="text-green-500">Message sent successfully!</p>}
            {formState.error && <p className="text-destructive">{formState.error}</p>}
          </form>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-lg font-semibold">Or find me on</h3>
          <div className="mt-4 flex justify-center gap-6">
            <a href="https://github.com/ShahJanBaloch" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground"><FiGithub className="h-8 w-8" /></a>
            {/* LinkedIn and Email will be added once verified */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;