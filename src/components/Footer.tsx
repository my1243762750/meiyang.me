import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import SiteIcon from "./SiteIcon"

export default async function Footer() {
  const t = await getTranslations("Footer")

  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer-inner">
        <p>{t("copyright", { year: new Date().getFullYear() })}</p>
        <Link className="portfolio-link" href="/projects/mei-ui-system"><SiteIcon name="layers" />mei-ui-system</Link>
      </div>
    </footer>
  )
}
