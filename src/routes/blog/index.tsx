import { createFileRoute } from "@tanstack/react-router";
import { BlogLayout } from "@/components/blog-layout";
import { blogPosts, formatPostDate } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog - DC Drip IV Therapy & Wellness" },
      {
        name: "description",
        content:
          "Drip guides, first-visit tips and wellness notes from the DC Drip IV therapy lounge in Washington, DC.",
      },
      { property: "og:title", content: "The DC Drip Blog" },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  const [featured, ...rest] = blogPosts;

  return (
    <BlogLayout>
      <section className="px-4 pt-12 sm:px-6 md:pt-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-aqua">The DC Drip Blog</p>
          <h1 className="mt-4 font-display text-5xl font-light leading-tight text-deep">
            Notes from the lounge. <span className="italic text-aqua">Wellness, decoded.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Drip guides, first-visit tips and membership news from our team in Washington, DC.
          </p>
        </div>
      </section>

      {featured && (
        <section className="px-4 pt-10 sm:px-6">
          <a
            href={`/blog/${featured.slug}`}
            className="mx-auto grid max-w-7xl overflow-hidden rounded-lg border border-border bg-deep text-white shadow-glow transition hover:opacity-95 md:grid-cols-2"
          >
            <img src={featured.image} alt={featured.imageAlt} className="h-72 w-full object-cover md:h-full" />
            <div className="p-8 md:p-12">
              <span className="rounded-full bg-white/12 px-3 py-1 text-xs font-black text-aqua">{featured.category}</span>
              <h2 className="mt-5 font-display text-4xl font-light text-white">{featured.title}</h2>
              <p className="mt-4 leading-7 text-white/75">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-white/60">
                {formatPostDate(featured.date)} · {featured.readMinutes} min read
              </p>
              <span className="mt-6 inline-flex text-sm font-black uppercase tracking-[0.14em] text-aqua">
                Read article →
              </span>
            </div>
          </a>
        </section>
      )}

      <section className="px-4 py-10 sm:px-6 md:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-lg border border-border bg-white shadow-sm transition hover:shadow-glow"
            >
              <img src={post.image} alt={post.imageAlt} className="aspect-[16/10] w-full object-cover" />
              <div className="p-6">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-black text-coral">{post.category}</span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-deep group-hover:text-coral">{post.title}</h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted-foreground">
                  {formatPostDate(post.date)} · {post.readMinutes} min read
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </BlogLayout>
  );
}
