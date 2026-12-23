import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "../ui/ThemeToggle";
import { useScrambleText } from "../../hooks/useScrambleText";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Certificates", path: "/certificates" },
  { name: "Contact", path: "/contact" },
];

const ScrambledNavLink = ({
  link,
  isActive,
}: {
  link: { name: string; path: string };
  isActive: boolean;
}) => {
  const { displayText, handlers } = useScrambleText(link.name);

  return (
    <NavLink
      to={link.path}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-accent hover:text-accent-foreground"
      }`}
      aria-label={link.name}
      {...handlers}
    >
      {displayText}
    </NavLink>
  );
};

const MobileScrambledNavLink = ({
  link,
  isActive,
  onClick,
}: {
  link: { name: string; path: string };
  isActive: boolean;
  onClick: () => void;
}) => {
  const { displayText, handlers } = useScrambleText(link.name);

  return (
    <NavLink
      to={link.path}
      onClick={onClick}
      className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-foreground hover:bg-accent hover:text-accent-foreground"
      }`}
      aria-label={link.name}
      {...handlers}
    >
      {displayText}
    </NavLink>
  );
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex-shrink-0">
            <NavLink to="/" className="font-heading text-2xl font-bold">
              Shah Jan
            </NavLink>
          </div>

          <div className="hidden md:block">
            <nav className="flex items-center space-x-4">
              {navLinks.map((link) => (
                <ScrambledNavLink
                  key={link.name}
                  link={link}
                  isActive={false}
                />
              ))}
              <ThemeToggle />
            </nav>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <FiX className="block h-6 w-6" />
              ) : (
                <FiMenu className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {navLinks.map((link) => (
              <MobileScrambledNavLink
                key={link.name}
                link={link}
                isActive={false}
                onClick={() => setIsOpen(false)}
              />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
