import { json, type MetaFunction } from "@remix-run/node";
import { useLoaderData, Link } from "@remix-run/react";
import ProjectCard from "~/components/ProjectCard";
import RoleCycler from "~/components/RoleCycler";
import { cms, prepareCmsContent } from "~/lib/cms.server";

export async function loader() {
  await prepareCmsContent();

  const [profile, entries] = await Promise.all([
    cms.getEntry("profile", "charles"),
    cms.getEntries("projects"),
  ]);

  if (!profile) {
    throw new Response("Portfolio profile not found", { status: 404 });
  }

  const projects = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order)
    .slice(0, 3);

  return json({ profile: profile.data, projects });
}

export const meta: MetaFunction = () => [
  { title: "David Charlie — Full-stack developer & Web3 builder" },
  {
    name: "description",
    content: "David Charlie builds thoughtful digital products, on-chain experiences, and useful tools.",
  },
];

export default function Index() {
  const { profile, projects } = useLoaderData<typeof loader>();

  return (
    <main className="space-y-28 pb-20 pt-20 sm:pt-28">
      <section className="hero-grid grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16" aria-labelledby="intro-title">
        <div className="hero-copy order-2 md:order-1">
          <p className="eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-muted">{profile.eyebrow}</p>
          <h1 id="intro-title" className="mt-6 max-w-3xl font-serif text-5xl leading-[1.03] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl text-balance">
            {profile.headline}
          </h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.bio}</p>
          <div className="mt-7">
            <RoleCycler />
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            <Link className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground" to="/projects">Explore selected work <span aria-hidden="true">↗</span></Link>
            <a className="text-muted transition-colors hover:text-foreground" href="https://github.com/davidcharlie381" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>

        <figure className="hero-portrait order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-none">
          <div className="portrait-frame relative overflow-hidden rounded-[2rem] bg-accent p-3">
            <img
              src={profile.image}
              alt="Portrait of David Charlie"
              fetchPriority="high"
              className="aspect-[0.86/1] w-full rounded-[1.5rem] object-cover object-center transition duration-700 hover:scale-[1.025]"
            />
            <figcaption className="absolute bottom-6 left-6 rounded-full bg-background/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur-sm">
              Building with curiosity
            </figcaption>
          </div>
        </figure>
      </section>

      <section id="work" aria-labelledby="work-title" className="space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-foreground/15 pb-5">
          <div>
            <p className="eyebrow text-xs font-semibold uppercase tracking-[0.2em] text-muted">A few things I’ve made</p>
            <h2 id="work-title" className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">Selected work</h2>
          </div>
          <Link className="rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground" to="/projects">All projects <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              title={project.title}
              description={project.data.description}
              image={project.data.image}
              imageAlt={project.data.imageAlt}
              live={project.data.live}
              source={project.data.source}
              stack={project.data.stack}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="grid gap-10 rounded-[2rem] bg-foreground p-7 text-background sm:p-10 md:grid-cols-[0.7fr_1.3fr] md:items-end" aria-labelledby="about-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/65">A little about how I work</p>
          <h2 id="about-title" className="mt-4 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">Curious by nature.<br />Builder by choice.</h2>
        </div>
        <div>
          <p className="max-w-2xl text-base leading-relaxed text-background/80">From smart contracts to polished product interfaces, I enjoy moving between the technical details and the human experience. The best work makes complex things feel clear, useful, and a little more joyful.</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Areas of focus">
            {profile.focus.map((item) => <li key={item} className="rounded-full border border-background/25 px-3 py-1.5 text-sm text-background">{item}</li>)}
          </ul>
        </div>
      </section>

      <section className="flex flex-col gap-6 border-t border-foreground/15 pt-8 sm:flex-row sm:items-end sm:justify-between" aria-labelledby="contact-title">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Have something in mind?</p>
          <h2 id="contact-title" className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">Let’s make it real.</h2>
        </div>
        <div className="flex gap-3">
          <a href="https://www.linkedin.com/in/charles-david-787aa5224" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">Say hello <span aria-hidden="true">↗</span></a>
          <Link to="/blog" className="inline-flex items-center rounded-full border border-foreground/15 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-surface">Read the blog</Link>
        </div>
      </section>
    </main>
  );
}
