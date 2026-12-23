import preview from "@/../.storybook/preview";

import { ThemeSwitcher } from "./ThemeSwitcher";

const meta = preview.meta({
    title: 'shared/ThemeSwitcher',
    component: ThemeSwitcher,
    parameters: {
        layout: "centered",
    },
});

export const Default = meta.story({});

