import type { Decorator } from "@storybook/react-vite";

export const ThemeDecorator: Decorator = (Story, context) => {
    const { theme } = context.globals || "pink-theme";

    return (
        <div className={theme}>
            <Story {...context} />
        </div>
    );
};
