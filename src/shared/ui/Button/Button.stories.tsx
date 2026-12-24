import { Button } from "./Button";

import preview from "@/../.storybook/preview";


const meta = preview.meta({
    title: "shared/Button",
    component: Button,
    parameters: {
        // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
        layout: "centered",
    },
    // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
    tags: ["autodocs"],
    args: { children: "Button" },
});

export const Primary = meta.story({
    args: {
        theme: "primary",
    },
});

export const Secondary = meta.story({
    args: {
        theme: "secondary",
    },
});

export const Tertiary = meta.story({
    args: {
        theme: "tertiary",
    },
});

export const Outline = meta.story({
    args: {
        theme: "outline",
    },
});

export const Ghost = meta.story({
    args: {
        theme: "ghost",
    },
});

export const Disabled = meta.story({
    args: {
        disabled: true,
    },
});

export const Loading = meta.story({
    args: {
        isLoading: true,
    },
});

export const DisabledAndLoading = meta.story({
    args: {
        disabled: true,
        isLoading: true,
    },
});

export const Large = meta.story({
    args: {
        size: "lg",
    },
});

export const Medium = meta.story({
    args: {
        size: "md",
    },
});

export const Small = meta.story({
    args: {
        size: "sm",
    },
});

export const ExtraSmall = meta.story({
    args: {
        size: "xs",
    },
});

export const Rounded = meta.story({
    args: {
        form: "rounded",
    },
});

export const Pill = meta.story({
    args: {
        form: "pill",
    },
});

export const Circle = meta.story({
    args: {
        form: "circle",
    },
});
