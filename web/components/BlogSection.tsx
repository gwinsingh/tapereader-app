import latest from "@/lib/blog-latest.json";

type Collection = {
  id: string;
  title: string;
  summary: string;
  href: string;
  series: boolean;
  count: number;
  updated: string;
  progress: { done: number; total: number } | null;
  latest: { title: string; slug: string; dateText: string }[];
};

// The research blog lives at /research as static pages (built by scripts/blog/build.js, which also writes
// lib/blog-latest.json). This block puts it at the top of the home page while the scanner is being rebuilt.
// It shows the blog's collections (the same shelf as /research), one card each, so a series reads as one item.
export default function BlogSection() {
  const collections = latest.collections as Collection[];
  return (
    <section className="rounded border border-accent/30 bg-panel p-5">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-text">Research blog</h2>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            Dated research notes: how market drops unfold, how well-known investors actually work, and what holds up
            in the data. {latest.count} notes in {collections.length} collections.
          </p>
        </div>
        <a
          href="/research"
          className="rounded bg-accent px-3 py-1.5 text-sm font-semibold text-bg hover:opacity-90"
        >
          Open the blog →
        </a>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {collections.map((c) => (
          <article key={c.id} className="flex flex-col rounded border border-border bg-bg/40 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              {c.series ? "Series, read in order" : "Collection"}
            </p>
            <h3 className="mt-1 text-base font-semibold">
              <a href={c.href} className="text-text hover:text-accent">
                {c.title}
              </a>
            </h3>
            <p className="mt-1 text-sm text-muted">{c.summary}</p>
            {c.progress && (
              <div
                className="mt-3 h-1.5 overflow-hidden rounded bg-border"
                role="img"
                aria-label={`${c.progress.done} of ${c.progress.total} parts published`}
              >
                <div
                  className="h-full rounded bg-accent"
                  style={{ width: `${Math.max(2, (c.progress.done / c.progress.total) * 100)}%` }}
                />
              </div>
            )}
            <p className="mt-2 text-xs text-muted">
              {c.progress
                ? `${c.progress.done} of ${c.progress.total} parts published`
                : `${c.count} ${c.count === 1 ? "note" : "notes"}`}
              {` · updated ${c.updated}`}
            </p>
            <ul className="mb-3 mt-3 divide-y divide-border border-y border-border">
              {c.latest.map((n) => (
                <li key={n.slug} className="flex items-baseline justify-between gap-3 py-2 text-sm">
                  <a href={`/research/${n.slug}`} className="font-medium text-text hover:text-accent">
                    {n.title}
                  </a>
                  <span className="shrink-0 font-mono text-xs text-muted">{n.dateText}</span>
                </li>
              ))}
            </ul>
            <a href={c.href} className="mt-auto text-sm font-semibold text-accent hover:underline">
              {c.series
                ? `The map and all ${c.count} notes`
                : c.count > 3
                  ? `All ${c.count} notes`
                  : "Open the collection"}
              {" →"}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
