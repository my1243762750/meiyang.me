import { getTranslations } from "next-intl/server"
import { getBlogPost, getAllBlogPosts } from "@/lib/mdx"
import { routing } from "@/i18n/routing"
import { notFound } from "next/navigation"
import { Link } from "@/i18n/navigation"
import MDXContent from "@/components/MDXContent"
import SiteIcon from "@/components/SiteIcon"

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllBlogPosts(locale).map(({ slug }) => ({ locale, slug })),
  )
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params
  const post = getBlogPost(slug, locale)
  if (!post) notFound()

  const t = await getTranslations("BlogPost")
  const { meta, content } = post

  return (
    <article className="blog-detail">
      <header className="site-page-hero">
        <div className="site-wrap site-detail-head blog-detail-head">
          <Link href="/blog" className="portfolio-link site-back"><SiteIcon name="back" />{t("back")}</Link>
          <div className="blog-detail-title">
            <span className="site-icon-tile"><SiteIcon name="book" /></span>
            <h1>{meta.title}</h1>
          </div>
          <p className="site-lede">{meta.description}</p>
          <div className="blog-article-meta">
            <time dateTime={meta.date}><SiteIcon name="calendar" />{meta.date}</time>
            {meta.readingTime && <span><SiteIcon name="clock" />{t("readingTime", { minutes: meta.readingTime })}</span>}
            {!!meta.tags?.length && (
              <ul className="portfolio-tags">
                {meta.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            )}
          </div>
        </div>
      </header>
      <div className="site-wrap blog-reading">
        <div className="site-reading-panel"><MDXContent content={content} /></div>
      </div>
    </article>
  )
}
