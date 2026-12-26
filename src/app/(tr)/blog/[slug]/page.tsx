import { notFound } from "next/navigation";
import { getPost, getPosts, getTranslatedSlug } from "@/content/posts";
import { pageMetadata } from "@/lib/metadata";
import { PostView } from "@/views/PostView";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts("tr").map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const post = getPost("tr", (await params).slug);
  if (!post) return {};
  return pageMetadata({
    locale: "tr",
    path: `/blog/${post.slug}`,
    otherPath: `/blog/${getTranslatedSlug("tr", post.slug)}`,
    title: post.title,
    description: post.summary,
  });
}

export default async function Page({ params }: Props) {
  const post = getPost("tr", (await params).slug);
  if (!post) notFound();
  return <PostView locale="tr" post={post} />;
}
