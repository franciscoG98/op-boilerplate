import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["en", "es", "it", "pt"],
  defaultLocale: "en"
});

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"]
};
