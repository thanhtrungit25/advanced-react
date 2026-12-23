import preview from "@/../.storybook/preview";

import LoginPage from "./LoginPage";

const meta = preview.meta({
    title: 'pages/LoginPage',
    component: LoginPage,
});

export const Default = meta.story({});
