import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";
import { formatDate } from "@/lib/format";

export function BlogPostsList({
  posts,
  heading: Heading,
}: {
  posts: BlogPostMeta[];
  heading: "h2" | "h3";
}) {
  return (
    <ul className="-mt-5 divide-y divide-border">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="group block py-5">
            <div className="flex items-baseline justify-between gap-4">
              <Heading className="text-balance text-base font-medium leading-6 text-foreground decoration-foreground/50 underline-offset-4 group-hover:underline">
                {post.title}
              </Heading>
              <time
                dateTime={post.date}
                className="shrink-0 text-sm tabular-nums text-muted-foreground"
              >
                {formatDate(post.date)}
              </time>
            </div>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground line-clamp-2">
              {post.excerpt}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
