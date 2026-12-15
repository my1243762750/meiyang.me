import { getTranslations, getLocale } from "next-intl/server"
import Card from "@/components/Card"
import ExtensionSection from "@/components/ExtensionSection"
import PageHeading from "@/components/PageHeading"
import { getAllProjects } from "@/lib/mdx"

export default async function ProjectsPage() {
  const t = await getTranslations("Projects")
  const locale = await getLocale()
  const projects = getAllProjects(locale)
  const featured = projects.filter(({ meta }) => meta.featured && !meta.store)
  const other = projects.filter(({ meta }) => !meta.featured && !meta.store)

  return (
    <>
      <PageHeading title={t("title")} description={t("subtitle")} icon="folder" />
      <div className="site-wrap site-page-content">
        {featured.length > 0 && (
          <section className="site-section" aria-labelledby="featured-projects">
            <h2 id="featured-projects">{t("featured")}</h2>
            <div className="portfolio-project-grid">
              {featured.map(({ slug, meta }) => <Card key={slug} slug={slug} project={meta} showDate />)}
            </div>
          </section>
        )}
        <ExtensionSection projects={projects} />
        {other.length > 0 && (
          <section className="site-section" aria-labelledby="other-projects">
            <h2 id="other-projects">{t("more")}</h2>
            <div className="portfolio-project-grid">
              {other.map(({ slug, meta }) => <Card key={slug} slug={slug} project={meta} showDate />)}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
