import { ThemeToggle } from '@/features/theme/theme-toggle';
import './site-header.css';

/** Menu links start with "/" so they work from any page. */
export function SiteHeader({
  skip = { href: '#history', label: 'Skip to my experience' },
}: {
  skip?: { href: string; label: string };
}) {
  return (
    <>
      <a className="skip" href={skip.href}>
        {skip.label}
      </a>

      <header className="topbar">
        <a className="plate" href="/#top" aria-label="Anthony Nkwa, home page">
          Anthony Nkwa
        </a>
        <div className="topbar-right">
          <nav aria-label="Sections">
            <a href="/#about">About</a>
            <a href="/#history">Experience</a>
            <a href="/#lines">Projects</a>
            <a href="/#github">GitHub</a>
            <a href="/blog">Blog</a>
            <a href="/#contact" className="nav-contact">
              Contact
            </a>
          </nav>
          <ThemeToggle />
        </div>
      </header>
    </>
  );
}
