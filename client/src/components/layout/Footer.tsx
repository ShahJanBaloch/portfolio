import { Link } from "react-router-dom";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { useScrambleText } from "../../hooks/useScrambleText";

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

const FooterLink = ({ name, href }: { name: string; href: string }) => {
  const { displayText, handlers } = useScrambleText(name);
  return (
    <Link
      to={href}
      {...handlers}
      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      {displayText}
    </Link>
  );
};

const Footer = () => (
  <footer className="mt-auto border-t border-border bg-background">
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Link to="/" className="text-lg font-semibold tracking-tight text-foreground">
            Shah Jan
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">
            Full-Stack, Mobile & AI Engineer.
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label="Footer navigation">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">Navigation</p>
            <FooterLink name="Home" href="/" />
            <FooterLink name="About" href="/about" />
            <FooterLink name="Projects" href="/projects" />
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium text-foreground">More</p>
            <FooterLink name="Skills" href="/skills" />
            <FooterLink name="Certificates" href="/certificates" />
            <FooterLink name="Contact" href="/contact" />
          </div>
        </nav>

        <div className="flex items-start gap-2">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-all hover:text-foreground hover:bg-accent"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-border pt-8">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Shah Jan. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;