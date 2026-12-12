import Image from "next/image"
import { publicAsset } from "@/lib/public-asset"
import { getTranslations, getLocale } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import PageHeading from "@/components/PageHeading"
import SiteIcon, { type SiteIconName } from "@/components/SiteIcon"
import { getAllBlogPosts } from "@/lib/mdx"

const postIcons: Partial<Record<string, SiteIconName>> = {
  "build-tools": "layers",
  "chat-app-devlog": "chat",
  "free-deployment": "cloud",
  "http-networking": "network",
  "js-interview-essentials": "code",
  "vue-reactivity": "branch",
}

export default async function BlogPage() {
  const t = await getTranslations("Blog")
  const locale = await getLocale()
  const posts = getAllBlogPosts(locale).sort((a, b) => b.meta.date.localeCompare(a.meta.date))
  const featured = posts.find(({ slug }) => slug === "chat-app-devlog")
  const other = posts.filter((post) => post !== featured)

  return (
    <>
      <PageHeading title={t("title")} description={t("subtitle")} icon="book" />
      <div className="site-wrap site-page-content">
        {featured && (
          <article className="blog-feature">
            <Link href={`/blog/${featured.slug}`} className="blog-feature-link">
              <div className="blog-feature-visual">
                <Image src={publicAsset("/projects/react-chat/chat.png")} alt="" width={3024} height={1670} sizes="(max-width: 47rem) 90vw, 47vw" />
                <span className="site-icon-tile"><SiteIcon name="chat" /></span>
              </div>
              <div className="blog-feature-copy">
                <p className="blog-feature-label">{t("featured")}</p>
                <h2>{featured.meta.title}</h2>
                <p>{featured.meta.description}</p>
                <div className="blog-feature-meta">
                  <time dateTime={featured.meta.date}><SiteIcon name="calendar" />{featured.meta.date}</time>
                  <span className="blog-read"><SiteIcon name="arrow" /></span>
                </div>
              </div>
            </Link>
          </article>
        )}
        {other.length > 0 && (
          <section className="site-section" aria-labelledby="blog-posts">
            <h2 id="blog-posts">{t("posts")}</h2>
            <div className="blog-list">
              {other.map(({ slug, meta }) => (
                <article key={slug} className="blog-row">
                  <Link href={`/blog/${slug}`}>
                    <span className="site-icon-tile"><SiteIcon name={postIcons[slug] ?? "book"} /></span>
                    <div className="blog-row-copy">
                      <h3>{meta.title}</h3>
                      <p>{meta.description}</p>
                      {!!meta.tags?.length && (
                        <ul className="portfolio-tags">
                          {meta.tags.map((tag) => <li key={tag}>{tag}</li>)}
                        </ul>
                      )}
                    </div>
                    <div className="blog-row-meta">
                      <time dateTime={meta.date}>{meta.date}</time>
                      <span className="blog-read"><SiteIcon name="arrow" /></span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
