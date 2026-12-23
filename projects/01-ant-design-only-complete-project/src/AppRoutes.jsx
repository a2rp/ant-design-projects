import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Spinner from "./components/spinner";

const Home = lazy(() => import("./pages/home"));
const ComponentCategory = lazy(() => import("./pages/componentCategory"));
const ComponentTopic = lazy(() => import("./pages/componentTopic"));
const NotFound = lazy(() => import("./pages/notFound"));

const AppRoutes = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Spinner />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/components" element={<ComponentCategory />} />
                <Route path="/components/:category" element={<ComponentCategory />} />
                <Route
                    path="/components/:category/:component"
                    element={<ComponentTopic />}
                />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
