import { getTranslations } from "next-intl/server"
import { Link } from "@/i18n/navigation"
import LocaleSwitcher from "./LocaleSwitcher"
import SiteNavLinks from "./SiteNavLinks"

export default async function Header() {
  const t = await getTranslations("Header")

  const nav = [
    { href: "/", label: t("home") },
    { href: "/projects", label: t("projects") },
    { href: "/blog", label: t("blog") },
    { href: "/about", label: t("about") },
  ]

  return (
    <header className="site-header">
      <nav className="site-nav site-wrap" aria-label={t("navigation")}>
        <Link href="/" className="site-brand">
          <span className="site-brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 17V7l7 6 7-6v10" />
            </svg>
          </span>
          <span>meiyang<span className="site-brand-domain">.me</span></span>
        </Link>
        <SiteNavLinks items={nav} />
        <LocaleSwitcher />
      </nav>
    </header>
  )
}
