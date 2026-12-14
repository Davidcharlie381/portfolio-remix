type ProjectCardProps = {
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  live?: string;
  source?: string;
  stack: string[];
  index: number;
};

export default function ProjectCard({
  title,
  description,
  image,
  imageAlt,
  live,
  source,
  stack,
  index,
}: ProjectCardProps) {
  return (
    <article className="project-card group min-w-0">
      <a
        className="project-card__image-link block overflow-hidden rounded-2xl bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        href={live ?? source ?? "#"}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title}${live ? " project" : " source repository"}`}
      >
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="aspect-[1.32/1] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </a>
      <div className="flex items-start justify-between gap-4 pt-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Selected work · {String(index + 1).padStart(2, "0")}</p>
          <h3 className="mt-2 font-serif text-2xl tracking-tight text-foreground">{title}</h3>
        </div>
        <a
          href={source ?? live ?? "#"}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${title} ${source ? "source code" : "project"}`}
          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 text-lg text-foreground transition-colors hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          <span aria-hidden="true">↗</span>
        </a>
      </div>
      {description ? <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{description}</p> : null}
      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
        {stack.map((item) => (
          <li key={item} className="rounded-full bg-surface px-3 py-1 text-xs text-foreground">{item}</li>
        ))}
      </ul>
    </article>
  );
}
