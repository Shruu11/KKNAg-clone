import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getI18n } from "@/i18n/server";
import { createTranslator } from "@/i18n/translate";

// The language comes from a cookie and sets <html lang>, so the layout renders per request.
export const instant = false;

export async function generateMetadata() {
  const { messages } = await getI18n();
  const t = createTranslator(messages);
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    icons: {
      icon: "/icons/favicon-32.webp",
      apple: "/icons/favicon-180.webp",
    },
  };
}

export default async function RootLayout({ children }) {
  const { locale, messages } = await getI18n();
  const t = createTranslator(messages);

  return (
    <html lang={locale}>
      <body>
        <I18nProvider locale={locale} messages={messages}>
          <a className="skip-link" href="#content">
            {t("common.skipToContent")}
          </a>
          <Header />
          <main id="content">{children}</main>
          <Footer />
          <WhatsAppButton />
        </I18nProvider>
      </body>
    </html>
  );
}
