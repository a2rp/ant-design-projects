import { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Spinner from "./components/spinner";

const Home = lazy(() => import("./pages/home"));
const Lesson = lazy(() => import("./pages/lesson"));
const NotFound = lazy(() => import("./pages/notFound"));

const AppRoutes = () => {
    const location = useLocation();

    return (
        <Suspense key={location.pathname} fallback={<Spinner />}>
            <Routes>
                <Route path="/" element={<Navigate to="/home" replace />} />
                <Route path="/home" element={<Home />} />
                <Route path="/foundations" element={<Lesson />} />
                <Route path="/foundations/:slug" element={<Lesson />} />
                <Route path="/theming" element={<Lesson />} />
                <Route path="/theming/:slug" element={<Lesson />} />
                <Route path="/components" element={<Lesson />} />
                <Route path="/components/:category" element={<Lesson />} />
                <Route path="/components/:category/:component" element={<Lesson />} />
                <Route path="/utilities" element={<Lesson />} />
                <Route path="/utilities/:slug" element={<Lesson />} />
                <Route path="/pro-components" element={<Lesson />} />
                <Route path="/pro-components/:slug" element={<Lesson />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
};

export default AppRoutes;
