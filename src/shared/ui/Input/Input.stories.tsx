import SearchIcon from "@/shared/assets/icons/Search.svg?react";

import { AppIcon } from "../AppIcon";

import { Input } from "./Input";

import preview from "@/../.storybook/preview";

const meta = preview.meta({
    title: "shared/Input",
    component: Input,
    parameters: {
        layout: "centered",
    },
    tags: ["autodocs"],
    args: { value: "", placeholder: "Enter text..." },
});

export const Default = meta.story({
    args: {
        placeholder: "Default",
    },
});

export const WithValue = meta.story({
    args: {
        value: "Some value",
    },
});

export const Password = meta.story({
    args: {
        type: "password",
        value: "123",
    },
});

export const Disabled = meta.story({
    args: {
        disabled: true,
    },
});

export const Rounded = meta.story({
    args: {
        rounded: true,
    },
});

export const WithIcon = meta.story({
    args: {
        Icon: <AppIcon size={20} Icon={SearchIcon} />,
    },
});
