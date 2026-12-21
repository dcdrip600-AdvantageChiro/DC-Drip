import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogLayout } from "@/components/blog-layout";
import { blogPosts, formatPostDate, getPost } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} - DC Drip Blog` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
        ]
      : [{ title: "DC Drip Blog" }],
  }),
  component: BlogPostPage,
});

function BlogPostPage() {
  const post = Route.useLoaderData();
  const more = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <BlogLayout>
      <article className="px-4 pt-10 sm:px-6 md:pt-14">
        <div className="mx-auto max-w-3xl">
          <a href="/blog" className="text-sm font-bold text-aqua hover:text-coral">
            ← All articles
          </a>
          <div className="mt-6">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-black text-coral">{post.category}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-light leading-tight text-deep sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {formatPostDate(post.date)} · {post.readMinutes} min read
          </p>
        </div>

        <img
          src={post.image}
          alt={post.imageAlt}
          className="mx-auto mt-8 h-[22rem] w-full max-w-5xl rounded-lg object-cover shadow-glow md:h-[28rem]"
        />

        <div className="mx-auto mt-10 max-w-3xl space-y-5 text-lg leading-8 text-muted-foreground">
          {post.body.map((block, i) => {
            if (typeof block === "string") return <p key={i}>{block}</p>;
            if ("heading" in block)
              return (
                <h2 key={i} className="pt-4 font-display text-2xl font-semibold text-deep">
                  {block.heading}
                </h2>
              );
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 marker:text-aqua">
                {block.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          })}

          <p className="rounded-2xl border border-border bg-secondary/60 p-5 text-sm leading-6">
            This article is general information, not medical advice. Our clinical team reviews your
            health history before any treatment to make sure it's right for you.
          </p>
        </div>
      </article>

      {more.length > 0 && (
        <section className="px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-aqua">Keep reading</p>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {more.map((p) => (
                <a
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group rounded-lg border border-border bg-white p-6 shadow-sm transition hover:shadow-glow"
                >
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-black text-coral">{p.category}</span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-deep group-hover:text-coral">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.excerpt}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </BlogLayout>
  );
}
