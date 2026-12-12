"use client"

import { useLocale, useTranslations } from "next-intl"
import { Link, usePathname } from "@/i18n/navigation"

const locales = [
  { code: "en", label: "EN", name: "English" },
  { code: "zh-CN", label: "中文", name: "简体中文" },
] as const

export default function LocaleSwitcher() {
  const locale = useLocale()
  const pathname = usePathname()
  const t = useTranslations("Header")

  return (
    <div className="site-languages" role="group" aria-label={t("language")}>
      {locales.map(({ code, label, name }) => (
        <Link key={code} href={pathname} locale={code} replace hrefLang={code} lang={code} aria-label={name} aria-current={locale === code ? "true" : undefined}>
          {label}
        </Link>
      ))}
    </div>
  )
}
