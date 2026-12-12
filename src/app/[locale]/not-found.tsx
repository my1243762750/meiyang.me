import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import SiteIcon from "@/components/SiteIcon"

export default async function NotFound() {
  const t = await getTranslations("NotFound")

  return (
    <section className="site-page-hero site-not-found">
      <div className="site-wrap site-not-found-inner">
        <span className="site-icon-tile"><SiteIcon name="compass" /></span>
        <h1>{t("title")}</h1>
        <p className="site-lede">{t("message")}</p>
        <Link href="/" className="portfolio-button portfolio-button-primary"><SiteIcon name="back" />{t("goHome")}</Link>
      </div>
    </section>
  )
}
