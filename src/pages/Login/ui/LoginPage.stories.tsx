import LoginPage from "./LoginPage";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: 'pages/LoginPage',
    component: LoginPage,
});

export const Default = meta.story({});
