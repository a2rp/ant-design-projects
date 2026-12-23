import { useEffect, useState } from "react";
import { ArrowUpOutlined } from "@ant-design/icons";
import styles from "./styles.module.css";

const SCROLL_VISIBILITY_THRESHOLD = 320;

const ScrollToTopButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const updateVisibility = () => {
            setIsVisible(window.scrollY > SCROLL_VISIBILITY_THRESHOLD);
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
        <button
            className={styles.scrollToTopButton}
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={handleScrollToTop}
        >
            <ArrowUpOutlined aria-hidden="true" />
        </button>
    );
};

export default ScrollToTopButton;
