import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shah-jan44/",
    icon: FaLinkedinIn,
  },
  {
    label: "GitHub",
    href: "https://github.com/ShahJanBaloch",
    icon: FaGithub,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/923221636023",
    icon: FaWhatsapp,
  },
];

const Footer = () => (
  <footer className="mt-auto border-t border-border bg-background transition-colors duration-300">
    <div className="container mx-auto flex flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <div>
        <Link
          to="/"
          className="font-heading text-lg font-bold tracking-tight text-foreground transition-colors duration-300"
        >
          Shah Jan
        </Link>
        <p className="mt-1 text-sm text-muted-foreground transition-colors duration-300">
          Full-Stack, Mobile & AI Engineer. Building thoughtful digital experiences.
        </p>
      </div>

      <nav
        className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
        aria-label="Footer navigation"
      >
        <Link to="/" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          Home
        </Link>
        <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          About
        </Link>
        <Link to="/skills" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          Skills
        </Link>
        <Link to="/projects" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          Projects
        </Link>
        <Link to="/certificates" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          Certificates
        </Link>
        <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors duration-200">
          Contact
        </Link>
      </nav>

      <div className="flex items-center justify-between gap-5 md:justify-end">
        <div className="flex gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
        >
          Top <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </div>
    <div className="border-t border-border py-4 text-center text-xs text-muted-foreground transition-colors duration-300">
      © {new Date().getFullYear()} Shah Jan — Full-Stack, Mobile & AI Engineer
    </div>
  </footer>
);

export default Footer;