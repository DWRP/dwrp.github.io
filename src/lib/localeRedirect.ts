export const LOCALE_STORAGE_KEY = "locale";

/** Synchronous redirect for static hosts. No visible loading copy. */
export const localeRedirectScript = `(function(){try{var supported=["en","pt-BR","es","zh-CN"];var key=${JSON.stringify(LOCALE_STORAGE_KEY)};var stored=null;try{stored=localStorage.getItem(key)}catch(e){}var pick=null;if(stored&&supported.indexOf(stored)!==-1)pick=stored;if(!pick){var langs=(navigator.languages&&navigator.languages.length)?navigator.languages:[navigator.language||"en"];for(var i=0;i<langs.length&&!pick;i++){var l=String(langs[i]||"").toLowerCase();if(l.indexOf("pt")===0)pick="pt-BR";else if(l.indexOf("es")===0)pick="es";else if(l.indexOf("zh")===0)pick="zh-CN";else if(l.indexOf("en")===0)pick="en"}}if(!pick)pick="en";location.replace("/"+pick+"/"+(location.hash||""))}catch(err){location.replace("/en/")}})();`;

const localeLinks = [
  ["en", "English"],
  ["pt-BR", "Português"],
  ["es", "Español"],
  ["zh-CN", "中文"],
] as const;

export function localeFallbackMarkup() {
  return localeLinks
    .map(([locale, label]) => `<a href="/${locale}/">${label}</a>`)
    .join(" ");
}

export function rootRedirectHtml() {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Douglas Pardim</title>
    <script>${localeRedirectScript}</script>
  </head>
  <body>
    <noscript>${localeFallbackMarkup()}</noscript>
  </body>
</html>
`;
}
