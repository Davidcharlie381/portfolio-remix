import { json, type MetaFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { cms, prepareCmsContent } from "~/lib/cms.server";

export async function loader() {
  await prepareCmsContent();
  const entries = await cms.getEntries("blog");
  const posts = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => (b.data.date ?? "").localeCompare(a.data.date ?? ""));
  return json({ posts });
}

export const meta: MetaFunction = () => [
  { title: "Notes & writing — David Charlie" },
  { name: "description", content: "Notes on building, learning, and exploring the web." },
];

export default function Blog() {
  const { posts } = useLoaderData<typeof loader>();

  return (
    <main className="min-h-[55vh] pb-20 pt-20 sm:pt-28">
      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Field notes</p>
        <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-[-0.05em] text-foreground sm:text-7xl">Notes from the build<span className="text-accent">.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">Ideas, experiments, and things I’m learning along the way.</p>
      </header>
      {posts.length ? (
        <ul className="mt-14 divide-y divide-foreground/15 border-y border-foreground/15">
          {posts.map((post) => (
            <li key={post.slug} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl text-foreground">
                  <Link className="transition-colors hover:text-accent" to={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>
                {post.data.description ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{post.data.description}</p> : null}
              </div>
              {post.data.date ? <time className="shrink-0 text-sm text-muted" dateTime={post.data.date}>{post.data.date}</time> : null}
            </li>
          ))}
        </ul>
      ) : (
        <section className="mt-14 max-w-2xl rounded-[2rem] bg-surface p-7 sm:p-10" aria-label="Writing coming soon">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">A little quiet here for now</p>
          <h2 className="mt-4 font-serif text-3xl text-foreground">The next good idea is still in progress.</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">New notes will show up here as I find something worth sharing. Until then, you can follow along with what I’m building on GitHub.</p>
          <a className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground" href="https://github.com/davidcharlie381" target="_blank" rel="noopener noreferrer">Visit GitHub <span aria-hidden="true">↗</span></a>
        </section>
      )}
    </main>
  );
}
