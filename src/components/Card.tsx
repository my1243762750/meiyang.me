import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import type { ProjectMeta } from "@/lib/types"
import ProjectVisual from "./ProjectVisual"
import SiteIcon from "./SiteIcon"

export default async function Card({ slug, project, showDate = false }: {
  slug: string
  project: ProjectMeta
  showDate?: boolean
}) {
  const t = await getTranslations("ProjectDetail")

  return (
    <article className="portfolio-project">
      <Link href={`/projects/${slug}`} className="portfolio-project-link">
        <ProjectVisual slug={slug} image={project.image} />
        <div className="portfolio-project-heading">
          <h3>{project.title}</h3>
          <span className="portfolio-project-arrow"><SiteIcon name="arrow" /></span>
        </div>
      </Link>
      <p className="portfolio-project-description">{project.description}</p>
      <div className="project-card-meta">
        {!!project.tags?.length && (
          <ul className="portfolio-tags" aria-label={t("techStack")}>
            {(showDate ? project.tags : project.tags.slice(0, 3)).map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {showDate && <time dateTime={project.date}><SiteIcon name="calendar" />{project.date}</time>}
      </div>
      {(project.demo || project.source) && (
        <div className="portfolio-project-actions">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="portfolio-link">
              <SiteIcon name="external" />{t("demo")}
            </a>
          )}
          {project.source && (
            <a href={project.source} target="_blank" rel="noopener noreferrer" className="portfolio-link">
              <SiteIcon name="code" />{t("source")}
            </a>
          )}
        </div>
      )}
    </article>
  )
}
