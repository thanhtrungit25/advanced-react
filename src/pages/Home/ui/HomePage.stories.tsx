import preview from "@/../.storybook/preview";

import HomePage from "./HomePage";

const meta = preview.meta({
    title: 'pages/HomePage',
    component: HomePage,
});

export const Default = meta.story({});
