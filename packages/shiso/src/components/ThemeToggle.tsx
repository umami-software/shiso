import { Moon, Sun } from '@/components/icons';
import { Button } from '@/components/ui/button';

/**
 * Both icons are always rendered and toggled via CSS on [data-theme], so the
 * server render matches the client regardless of the user's stored theme.
 */
export function ThemeToggle({ label }: { label: string }) {
  const handleClick = () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);

    try {
      localStorage.setItem('shiso-theme', next);
    } catch {
      // Ignore storage failures (private mode, etc).
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="shiso:inline-flex shiso:size-8 shiso:items-center shiso:justify-center shiso:rounded-md shiso:text-foreground shiso:hover:bg-accent shiso:hover:text-accent-foreground"
      onClick={handleClick}
      aria-label={label}
    >
      <Sun className="shiso:size-3.5 shiso:dark:hidden" />
      <Moon className="shiso:hidden shiso:size-3.5 shiso:dark:block" />
    </Button>
  );
}
