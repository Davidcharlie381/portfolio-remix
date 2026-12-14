import { json, type MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import ProjectCard from "~/components/ProjectCard";
import { cms, prepareCmsContent } from "~/lib/cms.server";

export async function loader() {
  await prepareCmsContent();
  const entries = await cms.getEntries("projects");
  const projects = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order);
  return json({ projects });
}

export const meta: MetaFunction = () => [
  { title: "Selected work — David Charlie" },
  { name: "description", content: "A selection of products and experiments by David Charlie." },
];

export default function Projects() {
  const { projects } = useLoaderData<typeof loader>();

  return (
    <main className="space-y-12 pb-20 pt-20 sm:pt-28">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">From idea to interface</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-[-0.05em] text-foreground sm:text-7xl">Selected work<span className="text-accent">.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">A few things I’ve built for curiosity, learning, and the belief that technology should make useful ideas easier to reach.</p>
      </header>
      <section className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3" aria-label="Portfolio projects">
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
      </section>
    </main>
  );
}
