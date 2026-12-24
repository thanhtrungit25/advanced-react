import { Spinner } from "./Spinner";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: "shared/Spinner",
    component: Spinner,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: "centered",
    },
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ["autodocs"],
    args: { size: "sm", theme: "primary" },
});

export const Default = meta.story({});
