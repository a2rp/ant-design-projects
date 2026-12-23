import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Spinner from "./components/spinner";

const Home = lazy(() => import("./pages/home"));
const ComponentCategory = lazy(() => import("./pages/componentCategory"));
const ComponentTopic = lazy(() => import("./pages/componentTopic"));
const SectionDirectory = lazy(() => import("./pages/sectionDirectory"));
const SectionTopic = lazy(() => import("./pages/sectionTopic"));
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
                <Route path="/foundations" element={<SectionDirectory />} />
                <Route path="/foundations/:topic" element={<SectionTopic />} />
                <Route path="/theming" element={<SectionDirectory />} />
                <Route path="/theming/:topic" element={<SectionTopic />} />
                <Route path="/guides" element={<SectionDirectory />} />
                <Route path="/guides/:topic" element={<SectionTopic />} />
                <Route path="/pro-components" element={<SectionDirectory />} />
                <Route path="/pro-components/:topic" element={<SectionTopic />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
