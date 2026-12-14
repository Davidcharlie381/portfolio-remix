import { Link, useLocation } from "@remix-run/react";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Notes" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="site-header sticky top-4 z-20 flex items-center justify-between gap-4 rounded-full border border-foreground/10 bg-background/90 px-3 py-2 shadow-sm shadow-foreground/5 backdrop-blur-xl sm:px-5">
      <Link to="/" className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-foreground" aria-label="David Charlie, home">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-accent font-serif text-base text-foreground" aria-hidden="true">D</span>
        <span className="hidden sm:inline">David Charlie</span>
      </Link>
      <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
        {links.map(({ to, label }) => {
          const active = pathname === to;
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${active ? "bg-foreground text-background" : "text-muted hover:bg-surface hover:text-foreground"}`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
