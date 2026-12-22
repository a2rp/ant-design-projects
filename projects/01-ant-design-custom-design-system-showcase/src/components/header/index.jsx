import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles.module.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("keydown", closeOnEscape);

        return () => window.removeEventListener("keydown", closeOnEscape);
    }, [isMenuOpen]);

    const handleNavigation = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <button
                    className={styles.brand}
                    type="button"
                    onClick={() => handleNavigation("/")}
                    aria-label="Go to overview"
                >
                    <img src="/logo.png" alt="" />
                    <span>Design System</span>
                </button>

                <button
                    className={styles.menuToggle}
                    type="button"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="site-navigation-drawer"
                    onClick={() => setIsMenuOpen((currentState) => !currentState)}
                >
                    <span className={styles.menuIcon} aria-hidden="true">
                        <span />
                        <span />
                        <span />
                    </span>
                </button>
            </div>

            <div
                className={`${styles.drawerBackdrop} ${isMenuOpen ? styles.drawerBackdropOpen : ""}`}
                aria-hidden={!isMenuOpen}
                onClick={() => setIsMenuOpen(false)}
            >
                <nav
                    className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ""}`}
                    id="site-navigation-drawer"
                    aria-label="Page navigation"
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className={styles.drawerHeader}>
                        <p>Pages</p>
                        <button
                            className={styles.drawerClose}
                            type="button"
                            aria-label="Close navigation menu"
                            tabIndex={isMenuOpen ? 0 : -1}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>

                    <button
                        className={styles.navigationLink}
                        type="button"
                        tabIndex={isMenuOpen ? 0 : -1}
                        onClick={() => handleNavigation("/")}
                    >
                        <span>Overview</span>
                        <span aria-hidden="true">&rarr;</span>
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
