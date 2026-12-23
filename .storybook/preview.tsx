import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";

import {
    ThemeDecorator,
    RouterDecorator,
    LanguageDecorator,
} from "@/shared/config/storybook";
import "../src/app/styles/index.scss";

export default definePreview({
    addons: [addonA11y(), addonDocs()],
    globalTypes: {
        theme: {
            name: "Theme",
            description: "App theme",
            toolbar: {
                icon: "circlehollow",
                items: [
                    { value: "blue-theme", title: "Blue Theme" },
                    { value: "pink-theme", title: "Pink Theme" },
                ],
                dynamicTitle: true,
            },
        },
        locale: {
            name: "Locale",
            description: "App locale",
            toolbar: {
                icon: "globe",
                items: [
                    { value: "en", title: "English" },
                    { value: "de", title: "Deutsch" },
                ],
                dynamicTitle: true,
            },
        },
    },
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    decorators: [ThemeDecorator, RouterDecorator, LanguageDecorator],
});
