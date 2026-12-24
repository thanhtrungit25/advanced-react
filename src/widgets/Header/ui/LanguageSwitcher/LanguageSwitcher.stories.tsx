import { LanguageSwitcher } from "./LanguageSwitcher";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: 'shared/LanguageSwitcher',
    component: LanguageSwitcher,
    parameters: {
        layout: "centered",
    },
});

export const Default = meta.story({});

