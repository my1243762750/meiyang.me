import { NextIntlClientProvider } from "next-intl"
import { getMessages, getLocale, getTranslations } from "next-intl/server"
import type { Metadata } from "next"
import Header from "@/components/Header"
import Footer from "@/components/Footer"

export const metadata: Metadata = {
  title: "meiyang.me",
  description: "Personal knowledge base and portfolio",
}

export default async function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  const messages = await getMessages()
  const t = await getTranslations("Header")

  return (
    <html lang={locale} className="h-full">
      <body className="site-body">
        <NextIntlClientProvider messages={messages}>
          <a href="#main-content" className="site-skip">{t("skip")}</a>
          <Header />
          <main id="main-content" className="site-main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
