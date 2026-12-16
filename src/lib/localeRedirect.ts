import type { AppLocale } from "@/i18n/routing";

export const LOCALE_STORAGE_KEY = "locale";
export const LOCALE_CHANGE_EVENT = "dwrp-locale";

export const localeDocumentTitles: Record<AppLocale, string> = {
  en: "Douglas Pardim - Fullstack Developer",
  "pt-BR": "Douglas Pardim - Desenvolvedor Fullstack",
  es: "Douglas Pardim - Desarrollador Fullstack",
  "zh-CN": "Douglas Pardim - 全栈开发工程师",
};

const supportedLocales = Object.keys(localeDocumentTitles);

/**
 * Runs in <head> before paint. Picks a locale and reveals that panel.
 * The public URL stays `/`.
 */
export const localeBootScript = `(function(){try{var supported=${JSON.stringify(supportedLocales)};var key=${JSON.stringify(LOCALE_STORAGE_KEY)};var titles=${JSON.stringify(localeDocumentTitles)};var stored=null;try{stored=localStorage.getItem(key)}catch(e){}var pick=null;if(stored&&supported.indexOf(stored)!==-1)pick=stored;if(!pick){var langs=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||"en"];for(var i=0;i<langs.length&&!pick;i++){var l=String(langs[i]||"").toLowerCase();if(l.indexOf("pt")===0)pick="pt-BR";else if(l.indexOf("es")===0)pick="es";else if(l.indexOf("zh")===0)pick="zh-CN";else if(l.indexOf("en")===0)pick="en"}}if(!pick)pick="en";var root=document.documentElement;root.setAttribute("data-locale",pick);root.lang=pick;if(titles[pick])document.title=titles[pick]}catch(err){}})();`;

/** Old `/en/` and `/pt-BR/` visits store that locale and return to `/`. */
export function localeHandoffScript(locale: string) {
  return `(function(){try{localStorage.setItem(${JSON.stringify(LOCALE_STORAGE_KEY)},${JSON.stringify(locale)})}catch(e){}location.replace("/"+(location.hash||""))})();`;
}
