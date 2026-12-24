import HomePage from "./HomePage";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: 'pages/HomePage',
    component: HomePage,
});

export const Default = meta.story({});
