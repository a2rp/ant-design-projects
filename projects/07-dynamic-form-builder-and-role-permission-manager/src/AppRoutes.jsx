import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import { config } from "./config";
import Loading from "./components/loading";

const NotFound = lazy(() => import("./pages/notFound"));

const routes = config.routes.map(({ path, load, label, description }) => ({
    path,
    Component: lazy(load),
    label,
    description,
}));

const AppRoutes = () => {
    const { pathname } = useLocation();

    return (
        <Suspense fallback={<Loading />} key={pathname}>
            <Routes>
                {routes.map(({ path, Component, label, description }) => (
                    <Route
                        key={path}
                        path={path}
                        element={
                            <Component
                                title={label}
                                description={description}
                            />
                        }
                    />
                ))}

                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
