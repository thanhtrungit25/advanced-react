import preview from "@/../.storybook/preview";

import { LanguageSwitcher } from "./LanguageSwitcher";

const meta = preview.meta({
    title: 'shared/LanguageSwitcher',
    component: LanguageSwitcher,
    parameters: {
        layout: "centered",
    },
});

export const Default = meta.story({});

