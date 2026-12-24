import type { i18n as I18nInstance } from "i18next";
import { createInstance } from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";
import { initReactI18next } from "react-i18next";

export const supportedLngs = ["en", "de"] as const;
export const i18n = createInstance() as I18nInstance;

i18n.use(Backend) // loads /locales/<language>/translation.json
    .use(LanguageDetector) // detects the user's language
    .use(initReactI18next)
    .init({
        fallbackLng: "en",
        debug: false, // logs what i18next does; turn off in production
        supportedLngs,
        interpolation: {
            // React escapes what it renders; escape t() output yourself
            // before dangerouslySetInnerHTML
            escapeValue: false,
        },
    });

export default i18n;
