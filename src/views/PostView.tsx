import Link from "next/link";
import { getReadingMinutes, type Block, type Post } from "@/content/posts";
import { getUi } from "@/content/ui";
import { formatDate, localePath, type Locale } from "@/lib/i18n";

function BlockView({ block }: { block: Block }) {
  if (block.type === "h2") return <h2>{block.text}</h2>;
  if (block.type === "p") return <p>{block.text}</p>;
  return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function PostView({ locale, post }: { locale: Locale; post: Post }) {
  const t = getUi(locale).blog;
  return (
    <article className="container page article">
      <header className="page-head">
        <Link className="back-link" href={localePath(locale, "/blog")}>← {t.back}</Link>
        <h1>{post.title}</h1>
        <p className="intro">{post.summary}</p>
        <p>
          <time dateTime={post.date}>{formatDate(locale, post.date)}</time>, {getReadingMinutes(post)} {t.minutes}
        </p>
      </header>
      <div className="prose">
        {post.body.map((block, index) => <BlockView key={index} block={block} />)}
      </div>
      <p className="muted article-tags">{post.tags.join(", ")}</p>
    </article>
  );
}
