const socials = [
  { label: "GitHub", href: "https://github.com/davidcharlie381" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/charles-david-787aa5224" },
  { label: "X", href: "https://x.com/davidcharlie_" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-5 border-t border-foreground/15 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>Designed & built with curiosity.</p>
      <nav aria-label="Social links" className="flex items-center gap-5">
        {socials.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground">
            {label}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </nav>
    </footer>
  );
}
