import { AppRoutes, routePaths } from "@/shared/config/router/routePaths.ts";

import {
    LOCAL_STORAGE_THEME_KEY,
    Theme,
    ThemeContext,
    type ThemeType,
} from "@/shared/config/theme/ThemeContext";
import { useTheme } from "@/shared/config/theme/useTheme";

export {
    default,
    default as i18n,
    supportedLngs,
} from "./i18n/i18n";
import { type CurrencyType, languageCurrencyList } from "@/shared/config/i18n/LanguageCurrencyList";
import { type SupportedLngsType, languageIconList } from "@/shared/config/i18n/LanguageIconList";

export {
    AppRoutes,
    routePaths,
    Theme,
    type ThemeType,
    ThemeContext,
    LOCAL_STORAGE_THEME_KEY,
    useTheme,
    
    type CurrencyType,
    languageCurrencyList,
    type SupportedLngsType,
    languageIconList,
}
