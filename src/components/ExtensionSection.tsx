import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import type { ProjectMeta } from "@/lib/types"
import SiteIcon from "./SiteIcon"

export default async function ExtensionSection({ projects, className = "" }: {
  projects: { slug: string; meta: ProjectMeta }[]
  className?: string
}) {
  const extensions = projects.flatMap(({ slug, meta }) =>
    meta.store ? [{ slug, title: meta.title, description: meta.description, store: meta.store }] : [],
  )
  if (extensions.length === 0) return null

  const t = await getTranslations("ProjectDetail")

  return (
    <section className={`site-section ${className}`} aria-labelledby="browser-extensions">
      <h2 id="browser-extensions">{t("extensions")}</h2>
      <ul className="extension-list">
        {extensions.map(({ slug, title, description, store }) => (
          <li className="extension-row" key={slug}>
            <span className="extension-icon"><SiteIcon name="browser" /></span>
            <div className="extension-info">
              <h3><Link href={`/projects/${slug}`}>{title}</Link></h3>
              <p>{description}</p>
            </div>
            <a href={store.url} target="_blank" rel="noopener noreferrer" className="portfolio-link extension-store">
              <SiteIcon name="external" />{t("store", { name: store.name })}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
