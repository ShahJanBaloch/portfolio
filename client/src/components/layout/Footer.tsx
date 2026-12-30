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
  <footer className="mt-auto border-t border-slate-200 bg-white">
    <div className="container mx-auto flex flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
      <div>
        <Link
          to="/"
          className="font-heading text-lg font-bold tracking-tight text-slate-950"
        >
          Shah Jan
        </Link>
        <p className="mt-1 text-sm text-slate-500">
          Full-Stack, Mobile & AI Engineer. Building thoughtful digital experiences.
        </p>
      </div>

      <nav
        className="flex flex-wrap gap-x-5 gap-y-2 text-sm"
        aria-label="Footer navigation"
      >
        <Link to="/" className="text-slate-600 hover:text-blue-700">
          Home
        </Link>
        <Link to="/about" className="text-slate-600 hover:text-blue-700">
          About
        </Link>
        <Link to="/skills" className="text-slate-600 hover:text-blue-700">
          Skills
        </Link>
        <Link to="/projects" className="text-slate-600 hover:text-blue-700">
          Projects
        </Link>
        <Link to="/certificates" className="text-slate-600 hover:text-blue-700">
          Certificates
        </Link>
        <Link to="/contact" className="text-slate-600 hover:text-blue-700">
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
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-700"
            >
              <Icon aria-hidden="true" />
            </a>
          ))}
        </div>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-700"
        >
          Top <FiArrowUp aria-hidden="true" />
        </button>
      </div>
    </div>
    <div className="border-t border-slate-100 py-4 text-center text-xs text-slate-500">
      © {new Date().getFullYear()} Shah Jan — Full-Stack, Mobile & AI Engineer
    </div>
  </footer>
);

export default Footer;