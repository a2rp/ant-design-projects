import { useEffect, useState } from "react";
import { VerticalAlignTopOutlined } from "@ant-design/icons";
import { FloatButton } from "antd";

const VISIBILITY_THRESHOLD = 320;

const GoToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > VISIBILITY_THRESHOLD);
        };

        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });

        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);

    const handleScrollToTop = () => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <FloatButton
            aria-label="Back to top"
            icon={<VerticalAlignTopOutlined aria-hidden="true" />}
            style={{ zIndex: 9 }}
            tooltip="Back to top"
            onClick={handleScrollToTop}
        />
    );
};

export default GoToTop;
