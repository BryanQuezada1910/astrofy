import en from "./en";
import es from "./es";

const messages = { es, en };
export type Language = keyof typeof messages;

const languages: Language[] = ["es", "en"];

// The optional route prefix keeps the original URLs for Spanish.
export function languagePaths() {
  return languages.map((lang) => ({ params: { lang: lang === "es" ? undefined : lang } }));
}

export async function localizedPages<T>(
  generate: (lang: Language, params: { lang: string | undefined }) => Promise<T[]>
) {
  const pages = await Promise.all(
    languagePaths().map(({ params }) => generate(params.lang ?? "es", params))
  );
  return pages.flat();
}

export function localizedPath(path: string, lang: Language) {
  const base = path.replace(/^\/en(?=\/|$)/, "") || "/";
  // Astro emits only the root error page as a standalone HTML file.
  if (/^\/404(?:\.html|\/)?$/.test(base)) return lang === "es" ? "/404.html" : "/en/404/";
  return lang === "es" ? base : `/en${base}`;
}

export function getI18n(url: URL) {
  const lang: Language = url.pathname.split("/")[1] === "en" ? "en" : "es";
  return {
    lang,
    t: messages[lang],
    href: (path: string) => localizedPath(path, lang),
  };
}
