import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { ThemeProvider } from "./app/providers/theme/ThemProvider.tsx";
import { ErrorBoundary } from "./app/providers/ErrorBoudary/ErrorBoudary.tsx";
import App from "./app/App.tsx";

import { i18n } from "@/shared/config";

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
