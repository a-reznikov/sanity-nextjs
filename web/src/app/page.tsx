import Link from "next/link";
import { stegaClean } from "next-sanity";
import { sanityFetch } from "@/sanity/live";
import { SITE_SETTINGS_QUERY } from "@/sanity/queries";

export default async function Home() {
  const { data } = await sanityFetch({
    query: SITE_SETTINGS_QUERY,
  });

  const title = data?.title ?? "Sanity is connected";
  const description =
    data?.description ??
    "Add a Site settings document in Sanity Studio to edit this page from the CMS.";
  const primaryCtaLabel = data?.primaryCtaLabel ?? "Open Studio";
  const primaryCtaUrl =
    data?.primaryCtaUrl ?? process.env.NEXT_PUBLIC_SANITY_STUDIO_URL ?? "http://localhost:3333";
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "a1sxdgwr";
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

  return (
    <main className="flex min-h-screen flex-col bg-zinc-50 px-6 py-6 text-zinc-950 sm:px-10">
      <header className="flex items-center justify-between border-b border-zinc-200 pb-4 text-sm">
        <span className="font-medium uppercase tracking-[0.18em] text-zinc-500">
          Sanity connected
        </span>
        <span className="text-zinc-500">{projectId}</span>
      </header>

      <section className="flex flex-1 items-center">
        <div className="grid w-full max-w-5xl gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)]">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
              Next.js + standalone Studio
            </p>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-zinc-600">{description}</p>

            <div className="flex flex-wrap gap-3 pt-2 text-sm font-medium">
              <Link
                href={stegaClean(primaryCtaUrl)}
                className="inline-flex h-11 items-center justify-center border border-zinc-900 bg-zinc-900 px-4 text-white transition-colors hover:bg-zinc-700"
              >
                {primaryCtaLabel}
              </Link>
              <Link
                href="/posts"
                className="inline-flex h-11 items-center justify-center border border-zinc-200 bg-white px-4 text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950"
              >
                View posts
              </Link>
              <span className="inline-flex h-11 items-center border border-zinc-200 px-4 text-zinc-600">
                Dataset: {dataset}
              </span>
            </div>
          </div>

          <aside className="border-t border-zinc-200 pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <dl className="grid gap-6 text-sm">
              <div>
                <dt className="mb-1 uppercase tracking-[0.18em] text-zinc-500">
                  Studio
                </dt>
                <dd className="text-zinc-700">
                  Standalone app in <code className="font-mono">studio/</code>
                </dd>
              </div>
              <div>
                <dt className="mb-1 uppercase tracking-[0.18em] text-zinc-500">
                  Frontend
                </dt>
                <dd className="text-zinc-700">
                  Connected through <code className="font-mono">next-sanity</code>
                </dd>
              </div>
              <div>
                <dt className="mb-1 uppercase tracking-[0.18em] text-zinc-500">
                  Live updates
                </dt>
                <dd className="text-zinc-700">
                  Ready for Visual Editing when draft mode is enabled
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </main>
  );
}
