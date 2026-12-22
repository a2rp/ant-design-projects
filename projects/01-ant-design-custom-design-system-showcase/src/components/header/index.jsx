import { useEffect, useState } from "react";
import {
    FiBox,
    FiEdit3,
    FiGrid,
    FiMoon,
    FiSearch,
    FiSliders,
    FiX,
} from "react-icons/fi";
import {
    FaCodepen,
    FaFacebookF,
    FaGithub,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const navigationIcons = {
    grid: FiGrid,
    sliders: FiSliders,
    box: FiBox,
    edit: FiEdit3,
    moon: FiMoon,
};

const profileIcons = {
    github: FaGithub,
    linkedin: FaLinkedinIn,
    facebook: FaFacebookF,
    youtube: FaYoutube,
    codepen: FaCodepen,
};

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();
    const location = useLocation();

    const normalizedSearchQuery = searchQuery.trim().toLowerCase();
    const filteredNavigation = siteData.navigation.filter((item) => {
        return (
            item.label.toLowerCase().includes(normalizedSearchQuery) ||
            item.path.toLowerCase().includes(normalizedSearchQuery) ||
            item.description.toLowerCase().includes(normalizedSearchQuery)
        );
    });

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
        setSearchQuery("");
    };

    const handleCloseMenu = () => {
        setIsMenuOpen(false);
        setSearchQuery("");
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <button
                    className={styles.brand}
                    type="button"
                    onClick={() => handleNavigation("/")}
                    aria-label={`Go to ${siteData.navigation[0].label}`}
                >
                    <img src={siteData.site.logoPath} alt="" />
                    <span>{siteData.site.brandLabel}</span>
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
                onClick={handleCloseMenu}
            >
                <nav
                    className={`${styles.drawer} ${isMenuOpen ? styles.drawerOpen : ""}`}
                    id="site-navigation-drawer"
                    aria-label="Page navigation"
                    onClick={(event) => event.stopPropagation()}
                >
                    <div className={styles.drawerControls}>
                        <label className={styles.searchField}>
                            <FiSearch aria-hidden="true" />
                            <input
                                type="search"
                                value={searchQuery}
                                aria-label="Search page routes"
                                placeholder="Search pages..."
                                tabIndex={isMenuOpen ? 0 : -1}
                                onChange={(event) => setSearchQuery(event.target.value)}
                            />
                        </label>
                        <button
                            className={styles.drawerClose}
                            type="button"
                            aria-label="Close navigation menu"
                            tabIndex={isMenuOpen ? 0 : -1}
                            onClick={handleCloseMenu}
                        >
                            <FiX aria-hidden="true" />
                        </button>
                    </div>

                    <div className={styles.drawerNavigation}>
                        <p className={styles.navigationHeading}>Pages</p>

                        {filteredNavigation.length > 0 ? (
                            filteredNavigation.map((item) => {
                                const Icon = navigationIcons[item.icon];
                                const isCurrentPage = location.pathname === item.path;

                                return (
                                    <button
                                        className={`${styles.navigationLink} ${isCurrentPage ? styles.navigationLinkActive : ""}`}
                                        type="button"
                                        key={item.id}
                                        tabIndex={isMenuOpen ? 0 : -1}
                                        aria-current={isCurrentPage ? "page" : undefined}
                                        onClick={() => handleNavigation(item.path)}
                                    >
                                        <Icon className={styles.navigationIcon} aria-hidden="true" />
                                        <span className={styles.navigationText}>
                                            <span className={styles.navigationLabel}>
                                                {item.label}
                                            </span>
                                            <span className={styles.navigationPath}>
                                                {item.path}
                                            </span>
                                        </span>
                                    </button>
                                );
                            })
                        ) : (
                            <p className={styles.emptySearch}>
                                No pages match “{searchQuery}”.
                            </p>
                        )}
                    </div>

                    <div className={styles.drawerProfileLinks}>
                        {siteData.footer.sidebarProfileLinkIds.map((linkId) => {
                            const link = siteData.externalLinks[linkId];
                            const Icon = profileIcons[linkId];

                            return (
                                <a
                                    className={styles.profileLink}
                                    href={link.href}
                                    key={linkId}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={link.label}
                                    title={link.label}
                                    tabIndex={isMenuOpen ? 0 : -1}
                                >
                                    <Icon aria-hidden="true" />
                                </a>
                            );
                        })}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
