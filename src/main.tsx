import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { i18n } from "@/shared/config";

import App from "./app/App.tsx";
import { ErrorBoundary } from "./app/providers/ErrorBoudary/ErrorBoudary.tsx";
import { ThemeProvider } from "./app/providers/theme/ThemProvider.tsx";

import "@/app/styles/index.scss";

void i18n;

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <BrowserRouter>
            <ThemeProvider>
                <ErrorBoundary>
                    <App />
                </ErrorBoundary>
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>,
);
