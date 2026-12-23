import { Link } from 'react-router-dom';
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold font-heading">Shah Jan</h3>
            <p className="text-sm text-muted-foreground">Full-Stack Engineer</p>
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/" className="text-muted-foreground hover:text-foreground">Home</Link>
            <Link to="/about" className="text-muted-foreground hover:text-foreground">About</Link>
            <Link to="/projects" className="text-muted-foreground hover:text-foreground">Projects</Link>
            <Link to="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link>
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="https://github.com/ShahJanBaloch" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground"><FiGithub className="h-6 w-6" /></a>
            {/* LinkedIn will be added once verified */}
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Shah Jan. All rights reserved.</p>
          <button onClick={scrollToTop} className="mt-4 sm:mt-0 inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
            Back to top <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;