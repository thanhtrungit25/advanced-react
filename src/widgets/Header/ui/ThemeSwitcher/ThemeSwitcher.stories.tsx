import { ThemeSwitcher } from "./ThemeSwitcher";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: 'shared/ThemeSwitcher',
    component: ThemeSwitcher,
    parameters: {
        layout: "centered",
    },
});

export const Default = meta.story({});

