import i18next from "i18next";
import middleware from "i18next-http-middleware";
import Backend from "i18next-fs-backend";
import path from "path";

await i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "ar", // Set Arabic as default fallback if desired
    preload: ["en", "ar"],
    backend: {
      
      loadPath: path.join(process.cwd(), "locales/{{lng}}/translation.json"),
    },
    detection: {
      order: ["querystring", "cookie", "header"],
      lookupQuerystring: "lang", // URL switch format: ?lang=ar or ?lang=en
      lookupCookie: "lang",      // Cookie name stored in client browser
      caches: ["cookie"],
      cookieMinutes: 10080,      // Persists language selection for 7 days
    },
  });

export default i18next;