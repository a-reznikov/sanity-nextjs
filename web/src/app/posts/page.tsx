import Image from "next/image";
import Link from "next/link";
import { sanityFetch } from "@/sanity/live";
import { urlFor } from "@/sanity/image";
import { POSTS_QUERY } from "@/sanity/queries";

export default async function PostsPage() {
  const { data: posts } = await sanityFetch({
    query: POSTS_QUERY,
  });

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-8 text-zinc-950 sm:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10">
        <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6">
          <Link
            href="/"
            className="text-sm uppercase tracking-[0.18em] text-zinc-500 transition-colors hover:text-zinc-900"
          >
            Back home
          </Link>
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Sanity collection</p>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Posts</h1>
            <p className="max-w-2xl text-lg leading-8 text-zinc-600">
              Content from your Sanity Studio, rendered in the Next.js app.
            </p>
          </div>
        </header>

        {posts.length > 0 ? (
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {posts.map((post) => {
              const imageUrl = post.image
                ? urlFor(post.image).width(1200).height(800).fit("crop").url()
                : null;

              return (
                <article
                  key={post._id}
                  className="overflow-hidden border border-zinc-200 bg-white"
                >
                  <div className="relative aspect-[4/3] bg-zinc-100">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={post.title ?? "Post image"}
                        fill
                        className="object-cover"
                        sizes="(min-width: 1280px) 24rem, (min-width: 768px) 50vw, 100vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm uppercase tracking-[0.18em] text-zinc-400">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 p-5">
                    <div className="space-y-2">
                      <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                        {post.slug?.current ?? "Draft"}
                      </p>
                      <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                        {post.title}
                      </h2>
                    </div>

                    <p className="text-sm leading-7 text-zinc-600">
                      {post.description ?? "Add a description in Sanity Studio to introduce this post."}
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <section className="border border-dashed border-zinc-300 bg-white px-6 py-12 text-center">
            <div className="mx-auto max-w-2xl space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                No posts yet
              </h2>
              <p className="text-sm leading-7 text-zinc-600">
                Open Sanity Studio, create your first post, and it will show up here.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
