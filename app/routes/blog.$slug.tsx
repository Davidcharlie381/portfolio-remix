import { json, type MetaFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { cms, prepareCmsContent, renderCmsMarkdown } from "~/lib/cms.server";

export async function loader({ params }: { params: { slug?: string } }) {
  await prepareCmsContent();
  const slug = params.slug;
  if (!slug) throw new Response("Not Found", { status: 404 });

  const post = await cms.getEntry("blog", slug);
  if (!post || post.data.status !== "published") {
    throw new Response("Not Found", { status: 404 });
  }

  return json({
    post: {
      ...post,
      renderedBody: renderCmsMarkdown(post.body),
    },
  });
}

export const meta: MetaFunction<typeof loader> = ({ data }) => [
  { title: data ? `${data.post.title} — David Charlie` : "Notes — David Charlie" },
  {
    name: "description",
    content: data?.post.data.description ?? "Notes on building, learning, and exploring the web.",
  },
];

export default function BlogPost() {
  const { post } = useLoaderData<typeof loader>();

  return (
    <main className="mx-auto min-h-[55vh] max-w-3xl pb-20 pt-20 sm:pt-28">
      <Link
        className="text-sm font-medium text-muted underline decoration-foreground/25 underline-offset-4 transition-colors hover:text-foreground"
        to="/blog"
      >
        Back to notes
      </Link>
      <article className="mt-10">
        <header>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            {post.data.tags?.join(" · ") || "Field notes"}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[1.03] tracking-[-0.05em] text-foreground text-balance sm:text-7xl">
            {post.title}
          </h1>
          {post.data.description ? (
            <p className="mt-6 text-lg leading-relaxed text-muted">{post.data.description}</p>
          ) : null}
          {post.data.date ? (
            <time className="mt-5 block text-sm text-muted" dateTime={post.data.date}>
              {post.data.date}
            </time>
          ) : null}
        </header>
        <div className="markdown-content mt-12 border-t border-foreground/15 pt-8">
          <div dangerouslySetInnerHTML={{ __html: post.renderedBody }} />
        </div>
      </article>
    </main>
  );
}
