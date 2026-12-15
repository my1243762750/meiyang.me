import Image from "next/image"
import { publicAsset } from "@/lib/public-asset"
import { getLocale, getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import { getAllProjects } from "@/lib/mdx"
import Card from "@/components/Card"
import ExtensionSection from "@/components/ExtensionSection"
import Icon from "@/components/SiteIcon"

export default async function Home() {
  const t = await getTranslations("Home")
  const locale = await getLocale()
  const projects = getAllProjects(locale)
  const featured = projects.filter(({ meta }) => meta.featured && !meta.store)
  const exam = featured.find(({ slug }) => slug === "acp-exam-prep")?.meta
  const tools = featured.find(({ slug }) => slug === "mei-tools")?.meta

  return (
    <div className="portfolio-home">
      <section className="portfolio-hero" aria-labelledby="portfolio-greeting" data-enter>
        <div className="site-wrap portfolio-hero-layout">
          <div className="portfolio-intro">
            <p className="portfolio-role"><Icon name="code" />{t("badge")}</p>
            <h1 id="portfolio-greeting">
              {t("greeting")} <span>Meiyang.</span>
            </h1>
            <p className="portfolio-description">{t("description")}</p>
            <div className="portfolio-actions">
              <Link href="/projects" className="portfolio-button portfolio-button-primary">
                <Icon name="folder" />{t("viewProjects")}<Icon name="arrow" />
              </Link>
              <Link href="/blog" className="portfolio-button portfolio-button-secondary">
                <Icon name="book" />{t("readBlog")}
              </Link>
            </div>
          </div>

          <div className="portfolio-showcase" aria-hidden="true">
            <div className="portfolio-grid" />
            <div className="portfolio-orbit" />
            <div className="portfolio-spark portfolio-spark-top"><Icon name="spark" /></div>
            <div className="portfolio-spark portfolio-spark-bottom"><Icon name="spark" /></div>
            {exam?.image && (
              <div className="portfolio-window portfolio-window-main">
                <div className="portfolio-window-bar">
                  <div className="portfolio-window-dots"><i /><i /><i /></div>
                  <span>{exam.title}</span>
                  <Icon name="external" />
                </div>
                <Image src={publicAsset(exam.image)} alt="" width={3024} height={1670} sizes="(max-width: 47rem) 80vw, 460px" preload />
              </div>
            )}
            {tools?.image && (
              <div className="portfolio-window portfolio-window-secondary">
                <div className="portfolio-preview-label"><Icon name="grid" />{tools.title}</div>
                <Image src={publicAsset(tools.image)} alt="" width={1512} height={835} sizes="(max-width: 47rem) 40vw, 260px" loading="eager" />
              </div>
            )}
            <div className="portfolio-code"><Icon name="code" /></div>
          </div>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="site-wrap portfolio-projects" aria-labelledby="portfolio-featured">
          <div className="portfolio-section-heading">
            <h2 id="portfolio-featured">{t("featuredProjects")}</h2>
            <Link href="/projects" className="portfolio-link">
              {t("viewAll")}<Icon name="arrow" />
            </Link>
          </div>
          <div className="portfolio-project-grid">
            {featured.map(({ slug, meta }) => <Card key={slug} slug={slug} project={meta} />)}
          </div>
        </section>
      )}
      <ExtensionSection projects={projects} className="site-wrap portfolio-projects" />
    </div>
  )
}
