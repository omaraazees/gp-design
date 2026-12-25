// The languages of the page. id is the name of the text file (<brand>.<id>.json) and of the portrait, path is what the live site puts before the route.
// To add one: a line here, its text file and its portrait. The list in the header, the routes and hreflang follow.
export const LANGUAGES = [
  { id: "en", lang: "en", path: "" },
  { id: "ar", lang: "ar", path: "/ar", dir: "rtl", script: "arabic" },
  { id: "fr", lang: "fr", path: "/fr" },
  { id: "de", lang: "de", path: "/de" },
  { id: "id", lang: "id", path: "/id", name: "Bahasa Indonesia" },
  { id: "ja", lang: "ja", path: "/ja", script: "japanese" },
  { id: "pt-br", lang: "pt-BR", path: "/pt-br", name: "Português (Brasil)" },
  { id: "es", lang: "es", path: "/es" },
];
// Fonts for letters that Gilroy and Lato do not have. tools/fonts.py makes the files. The Japanese one holds only the characters of the page, so run it again after a change of the text.
export const SCRIPTS = {
  arabic: { name: "Noto Sans Arabic", file: "noto-arabic", range: "U+0600-06FF,U+0750-077F,U+200C-200F,U+FB50-FDFF,U+FE70-FEFF" },
  japanese: { name: "Noto Sans JP", file: "noto-japanese", range: "U+3000-30FF,U+4E00-9FFF,U+FF00-FFEF" },
};
