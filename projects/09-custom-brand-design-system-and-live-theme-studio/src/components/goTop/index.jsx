import { useEffect, useState } from "react";
import { ArrowUpOutlined } from "@ant-design/icons";

import { config } from "../../config";

import styles from "./styles.module.css";

const GoTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > config.settings.goTopThreshold);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "instant"
                : "smooth",
        });
    };

    if (!visible) return null;

    return (
        <button
            type="button"
            className={styles.wrapper}
            data-hover="surface"
            onClick={handleClick}
            aria-label="Scroll to top"
            title="Scroll to top"
        >
            <ArrowUpOutlined />
        </button>
    );
};

export default GoTop;
