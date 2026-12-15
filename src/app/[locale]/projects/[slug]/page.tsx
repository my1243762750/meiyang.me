import { getTranslations } from "next-intl/server"
import { getProject, getAllProjects } from "@/lib/mdx"
import { routing } from "@/i18n/routing"
import { notFound } from "next/navigation"
import { Link } from "@/i18n/navigation"
import MDXContent from "@/components/MDXContent"
import ProjectVisual from "@/components/ProjectVisual"
import SiteIcon from "@/components/SiteIcon"

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProjects(locale).map(({ slug }) => ({ locale, slug })),
  )
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>
}) {
  const { slug, locale } = await params
  const project = getProject(slug, locale)
  if (!project) notFound()

  const t = await getTranslations("ProjectDetail")
  const { meta, content } = project
  const primaryUrl = meta.store?.url ?? meta.demo

  return (
    <article className="project-detail">
      <header className="site-page-hero">
        <div className="site-wrap site-detail-head">
          <Link href="/projects" className="portfolio-link site-back"><SiteIcon name="back" />{t("back")}</Link>
          <div className="project-detail-layout">
            <div>
              <h1>{meta.title}</h1>
              <p className="site-lede">{meta.description}</p>
              {(primaryUrl || meta.source) && (
                <div className="portfolio-actions">
                  {primaryUrl && (
                    <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="portfolio-button portfolio-button-primary">
                      <SiteIcon name="external" />{meta.store ? t("store", { name: meta.store.name }) : t("demo")}
                    </a>
                  )}
                  {meta.source && (
                    <a href={meta.source} target="_blank" rel="noopener noreferrer" className={`portfolio-button ${primaryUrl ? "portfolio-button-secondary" : "portfolio-button-primary"}`}>
                      <SiteIcon name="code" />{t("source")}
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="project-detail-visual">
              <ProjectVisual slug={slug} image={meta.image} title={meta.title} />
            </div>
          </div>
        </div>
      </header>
      <div className="site-wrap project-reading">
        <div className="site-reading-panel">
          <MDXContent content={content} />
        </div>
        <aside className="project-facts">
          <time dateTime={meta.date}><SiteIcon name="calendar" />{meta.date}</time>
          {!!meta.tags?.length && (
            <>
              <h2>{t("techStack")}</h2>
              <ul className="portfolio-tags">
                {meta.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </>
          )}
        </aside>
      </div>
    </article>
  )
}
