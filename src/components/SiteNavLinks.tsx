"use client"

import { Link, usePathname } from "@/i18n/navigation"

export default function SiteNavLinks({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname()

  return (
    <ul className="site-nav-links">
      {items.map(({ href, label }) => (
        <li key={href}>
          <Link href={href} aria-current={pathname === href ? "page" : pathname.startsWith(`${href}/`) ? "location" : undefined}>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
