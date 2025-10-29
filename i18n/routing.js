import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["ar", "da", "de", "el", "en", "es", "fi", "fr", "he", "hi", "it", "ja", "ko", "kn", "nl", "pl", "pt", "ru", "sv", "ta", "te", "th", "zh"],

  // Used when no locale matches
  defaultLocale: "en",
});
