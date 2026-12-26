import { notFound } from "next/navigation";
import { getPost, getPosts, getTranslatedSlug } from "@/content/posts";
import { pageMetadata } from "@/lib/metadata";
import { PostView } from "@/views/PostView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts("en").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost("en", (await params).slug);
  if (!post) return {};
  return pageMetadata({
    locale: "en",
    path: `/blog/${post.slug}`,
    otherPath: `/blog/${getTranslatedSlug("en", post.slug)}`,
    title: post.title,
    description: post.summary,
  });
}

export default async function Page({ params }: Props) {
  const post = getPost("en", (await params).slug);
  if (!post) notFound();
  return <PostView locale="en" post={post} />;
}
