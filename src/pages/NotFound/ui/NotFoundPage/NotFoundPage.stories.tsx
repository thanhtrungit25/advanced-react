import NotFoundPage from "./NotFoundPage";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: "pages/NotFoundPage",
    component: NotFoundPage,
});

export const Default = meta.story({});
