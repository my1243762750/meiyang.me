import Image from "next/image"
import { publicAsset } from "@/lib/public-asset"
import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import SiteIcon, { type SiteIconName } from "@/components/SiteIcon"

const skills = [
  ["jsTs", "code"],
  ["reactNext", "layers"],
  ["vueNuxt", "grid"],
  ["nodeExpress", "terminal"],
  ["cssTailwind", "photo"],
  ["flutterDart", "phone"],
  ["webExtensions", "browser"],
  ["gitCicd", "branch"],
  ["restWebsocket", "network"],
] as const satisfies ReadonlyArray<readonly [string, SiteIconName]>

export default async function AboutPage() {
  const t = await getTranslations("About")

  return (
    <>
      <header className="site-page-hero">
        <div className="site-wrap about-hero">
          <div className="about-intro">
            <span className="site-icon-tile"><SiteIcon name="person" /></span>
            <h1>{t("title")}</h1>
            <p className="site-lede">{t("p1")}</p>
            <p>
              {t("p2Start")}{" "}
              <Link className="site-inline-link" href="/projects/mei-ui-system">{t("p2Link")}</Link>
              {t("p2End")}
            </p>
            <div className="portfolio-actions">
              <Link href="/projects" className="portfolio-button portfolio-button-primary"><SiteIcon name="folder" />{t("viewProjects")}</Link>
              <a href="https://github.com/my1243762750/mei-ui-system" target="_blank" rel="noopener noreferrer" className="portfolio-button portfolio-button-secondary"><SiteIcon name="code" />{t("viewSource")}</a>
            </div>
          </div>
          <Link className="about-design" href="/projects/mei-ui-system">
            <div className="about-design-visual">
              <Image src={publicAsset("/projects/design-system/preview.svg")} alt="" width={1200} height={680} sizes="(max-width: 47rem) 90vw, 48vw" />
            </div>
            <div className="about-design-label">
              <Image src={publicAsset("/projects/design-system/mark.svg")} alt="" width={40} height={40} />
              <span>{t("p2Link")}</span>
              <SiteIcon name="arrow" />
            </div>
          </Link>
        </div>
      </header>
      <section className="site-wrap site-page-content site-section about-skills" aria-labelledby="skills">
        <h2 id="skills">{t("skillsTitle")}</h2>
        <ul className="about-skill-grid">
          {skills.map(([key, icon]) => (
            <li key={key}><span className="site-icon-tile"><SiteIcon name={icon} /></span>{t(`skills.${key}`)}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
