import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
    >
      <span className="sr-only">Toggle theme</span>
      {theme === 'dark' ? (
        <FiSun className="h-6 w-6" />
      ) : (
        <FiMoon className="h-6 w-6" />
      )}
    </button>
  );
}