import { Suspense } from "react";
import { Routes, Route } from "react-router";

import { PageLoader } from "@/widgets/PageLoader";

import { routeConfig } from "./routerConfig";

export const AppRouter = () => {
    return (
        <Routes>
            {routeConfig.map((route) => (
                <Route
                    key={route.path}
                    path={route.path}
                    element={
                        <Suspense key={route.path} fallback={<PageLoader />}>
                            {route.element}
                        </Suspense>
                    }
                />
            ))}
        </Routes>
    );
};
