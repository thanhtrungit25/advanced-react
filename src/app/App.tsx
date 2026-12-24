import { Suspense } from "react";

import { AppRouter } from "@/app/providers/router/AppRouter";

import { PageLoader } from "@/widgets/PageLoader";

function App() {
    return (
        <Suspense fallback={<PageLoader />}>
            <AppRouter />
        </Suspense>
    );
}

export default App;
