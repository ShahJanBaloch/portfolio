import { FiMoon, FiSun, FiMonitor } from "react-icons/fi";
import { useTheme } from "@/hooks/useTheme";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground transition-all hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          aria-label="Toggle theme"
        >
          <FiSun className={`h-5 w-5 transition-all duration-300 ${resolvedTheme === 'light' ? 'rotate-0 scale-100' : '-rotate-90 scale-0'}`} />
          <FiMoon className={`absolute h-5 w-5 transition-all duration-300 ${resolvedTheme === 'dark' ? 'rotate-0 scale-100' : 'rotate-90 scale-0'}`} />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Content
        className="absolute right-0 mt-2 w-44 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-xl animate-in fade-in-80 zoom-in-95"
        align="end"
        sideOffset={8}
      >
        <DropdownMenu.Item
          className="relative flex cursor-default select-none items-center gap-2 rounded-lg px-3 py-2.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          onClick={() => setTheme("light")}
        >
          <FiSun className="h-4 w-4" />
          Light
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className="relative flex cursor-default select-none items-center gap-2 rounded-lg px-3 py-2.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          onClick={() => setTheme("dark")}
        >
          <FiMoon className="h-4 w-4" />
          Dark
        </DropdownMenu.Item>
        <DropdownMenu.Item
          className="relative flex cursor-default select-none items-center gap-2 rounded-lg px-3 py-2.5 text-sm outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          onClick={() => setTheme("system")}
        >
          <FiMonitor className="h-4 w-4" />
          System
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}