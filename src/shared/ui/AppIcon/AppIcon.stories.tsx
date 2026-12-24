import SearchIcon from "@/shared/assets/icons/Search.svg?react";

import { AppIcon } from "./AppIcon";

import preview from "@/../.storybook/preview";

const meta = preview.meta({
    title: 'shared/AppIcon',
    component: AppIcon,
    parameters: {
    // Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
    layout: 'centered',
  },
  // This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
  tags: ['autodocs'],
  args: { Icon: SearchIcon },
});

export const Default = meta.story({});

export const Filled = meta.story({
    args: { filled: true }
});

export const WithBackground = meta.story({
    args: { theme: "background" }
});
