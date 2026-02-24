import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ locale }) => {
  const supportedLocales = ["en", "es", "it", "pt"];

  const resolvedLocale =
    typeof locale === "string" && supportedLocales.includes(locale)
      ? locale
      : "en";

  return {
    locale: resolvedLocale,
    messages: (await import(`./messages/${resolvedLocale}.json`)).default
  };
});
