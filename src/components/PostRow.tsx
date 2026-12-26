import Link from "next/link";
import { getReadingMinutes, type Post } from "@/content/posts";
import { formatDate, localePath, type Locale } from "@/lib/i18n";

type Props = { locale: Locale; post: Post; minutesLabel: string; headingLevel?: 2 | 3 };

export function PostRow({ locale, post, minutesLabel, headingLevel = 3 }: Props) {
  const Heading = `h${headingLevel}` as const;
  return (
    <li className="row">
      <p className="row-side">
        <time dateTime={post.date}>{formatDate(locale, post.date)}</time>
        <br />
        {getReadingMinutes(post)} {minutesLabel}
      </p>
      <div className="row-main">
        <Heading className="row-title">
          <Link href={localePath(locale, `/blog/${post.slug}`)}>{post.title}</Link>
        </Heading>
        <p>{post.summary}</p>
      </div>
    </li>
  );
}
