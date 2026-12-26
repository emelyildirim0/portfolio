import { PageHead } from "@/components/PageHead";
import { PostRow } from "@/components/PostRow";
import { getPosts } from "@/content/posts";
import { getUi } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function BlogView({ locale }: { locale: Locale }) {
  const t = getUi(locale).blog;
  return (
    <div className="container page">
      <PageHead title={t.title} lead={t.lead} />
      <ul className="rows">
        {getPosts(locale).map((post) => (
          <PostRow key={post.slug} locale={locale} post={post} minutesLabel={t.minutes} headingLevel={2} />
        ))}
      </ul>
    </div>
  );
}
