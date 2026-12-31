import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useScrambleText } from "../../hooks/useScrambleText";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "Certificates", href: "/certificates" },
  { name: "Contact", href: "/contact" },
];

const NavLink = ({ name, href, isActive }: { name: string; href: string; isActive: boolean }) => {
  const { displayText, handlers } = useScrambleText(name);

  return (
    <Link
      to={href}
      {...handlers}
      aria-label={name}
      className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
        isActive
          ? "text-foreground"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {displayText}
    </Link>
  );
};

const MobileNavLink = ({ name, href, isActive, onClick }: { name: string; href: string; isActive: boolean; onClick: () => void }) => {
  const { displayText, handlers } = useScrambleText(name);

  return (
    <Link
      to={href}
      onClick={onClick}
      {...handlers}
      aria-label={name}
      className={`rounded-lg px-4 py-3 text-sm font-medium transition-all ${
        isActive ? "text-foreground bg-accent" : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {displayText}
    </Link>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header className="fixed top-0 z-50 w-full glass border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-medium text-foreground transition-opacity hover:opacity-80"
          >
            <span className="text-lg font-semibold tracking-tight">SJ</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                name={link.name}
                href={link.href}
                isActive={isActive(link.href)}
              />
            ))}
            <div className="ml-2 pl-2 border-l border-border">
              <ThemeToggle />
            </div>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <FiX className="h-5 w-5" aria-hidden="true" /> : <FiMenu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="absolute top-full left-0 right-0 glass border-b border-border px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <MobileNavLink
                key={link.name}
                name={link.name}
                href={link.href}
                isActive={isActive(link.href)}
                onClick={() => setIsOpen(false)}
              />
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;