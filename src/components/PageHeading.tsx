import SiteIcon, { type SiteIconName } from "./SiteIcon"

export default function PageHeading({ title, description, icon }: {
  title: string
  description?: string
  icon: SiteIconName
}) {
  return (
    <header className="site-page-hero">
      <div className="site-wrap site-page-heading">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        <div className="site-page-art" aria-hidden="true">
          <span className="site-page-tile"><SiteIcon name={icon} /></span>
          <span className="site-page-spark"><SiteIcon name="spark" /></span>
        </div>
      </div>
    </header>
  )
}
