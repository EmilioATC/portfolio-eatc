/**
 * Description: Section component that displays a grid of all blog posts.
 * Function: Fetches and renders blog posts in a responsive grid using the modern PostCard component.
 * Author: Emilio Torres
 */

import SectionContainer from "@/components/ui/section-container";
import PostCard from "@/components/ui/post-card";
import Link from "next/link";
import { fetchSanityPosts } from "@/sanity/lib/fetch";
import { PAGE_QUERY_RESULT } from "@/sanity.types";

type AllPostsProps = Extract<
  NonNullable<NonNullable<PAGE_QUERY_RESULT>["blocks"]>[number],
  { _type: "all-posts" }
>;

export default async function AllPosts({
  padding,
  colorVariant = "slate",
}: AllPostsProps) {
  const posts = await fetchSanityPosts();

  return (
    <SectionContainer color={colorVariant} padding={padding}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4">
        {posts.map((post) => (
          <Link
            key={post?.slug?.current}
            className="flex w-full h-full"
            href={`/blog/${post?.slug?.current}`}
          >
            <PostCard
              title={post?.title ?? ""}
              excerpt={post?.excerpt ?? ""}
              image={post?.image ?? null}
              date={post?._createdAt ? new Date(post._createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }) : undefined}
            />
          </Link>
        ))}
      </div>
    </SectionContainer>
  );
}
