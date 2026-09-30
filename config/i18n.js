import i18next from "i18next";
import middleware from "i18next-http-middleware";
import Backend from "i18next-fs-backend";
import path from "path";

await i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: "ar", // Set Arabic as default fallback if desired
    supportedLangs: ['en', 'ar'],
    preload: ["en", "ar"],
    cleanCode: true,
    // debug: true,
    backend: {
      
      loadPath: path.join(process.cwd(), "locales/{{lng}}/translation.json"),
    },
    detection: {
      order: ["querystring", "cookie", "header"],
      lookupQuerystring: "lang", // URL switch format: ?lang=ar or ?lang=en
      lookupCookie: "lang",      // Cookie name stored in client browser
      caches: ["cookie"],
     
      cookieExpirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Persists language selection for 7 days
      cookieSameSite: "lax",
 
    },
  });

export default i18next;