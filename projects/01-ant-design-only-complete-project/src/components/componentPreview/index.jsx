import { lazy, Suspense } from "react";
import styles from "./styles.module.css";

const previewsByCategory = {
    General: lazy(() => import("./previews/general")),
    Layout: lazy(() => import("./previews/layout")),
    Navigation: lazy(() => import("./previews/navigation")),
    "Data Entry": lazy(() => import("./previews/dataEntry")),
    "Data Display": lazy(() => import("./previews/dataDisplay")),
    Feedback: lazy(() => import("./previews/feedback")),
    Other: lazy(() => import("./previews/other")),
};

const ComponentPreview = ({ categoryName, componentName }) => {
    const Preview = previewsByCategory[categoryName];

    if (!Preview) {
        return <div className={styles.preview}>Preview not available for this category.</div>;
    }

    return (
        <div className={styles.preview}>
            <Suspense fallback={<div role="status">Loading interactive example...</div>}>
                <Preview componentName={componentName} />
            </Suspense>
        </div>
    );
};

export default ComponentPreview;
