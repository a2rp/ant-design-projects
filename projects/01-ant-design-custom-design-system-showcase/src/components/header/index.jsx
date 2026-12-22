import { useEffect, useRef, useState } from "react";
import {
    FiBox,
    FiBookOpen,
    FiChevronDown,
    FiChevronRight,
    FiCoffee,
    FiExternalLink,
    FiGrid,
    FiGlobe,
    FiHeart,
    FiLayers,
    FiMail,
    FiMoon,
    FiSearch,
    FiSliders,
    FiSun,
    FiTool,
    FiX,
} from "react-icons/fi";
import {
    FaCodepen,
    FaFacebookF,
    FaGithub,
    FaLinkedinIn,
    FaPatreon,
    FaYoutube,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import useThemeState from "../../hooks/useThemeState.js";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const navigationIcons = {
    grid: FiGrid,
    sliders: FiSliders,
    box: FiBox,
    moon: FiMoon,
    tools: FiTool,
    layers: FiLayers,
};

const profileIcons = {
    portfolio: FiGlobe,
    github: FaGithub,
    publicRepositories: FiBookOpen,
    linkedin: FaLinkedinIn,
    facebook: FaFacebookF,
    youtube: FaYoutube,
    codepen: FaCodepen,
    email: FiMail,
    supportPage: FiHeart,
    buyMeACoffee: FiCoffee,
    patreon: FaPatreon,
};

const EMPTY_NAVIGATION = [];

const filterNavigation = (items, query) => {
    if (!query) {
        return items;
    }

    return items.reduce((matchingItems, item) => {
        const matchesItem = [item.label, item.path, item.description ?? ""]
            .join(" ")
            .toLowerCase()
            .includes(query);

        if (matchesItem) {
            matchingItems.push(item);
            return matchingItems;
        }

        const matchingChildren = filterNavigation(item.children ?? [], query);

        if (matchingChildren.length > 0) {
            matchingItems.push({ ...item, children: matchingChildren });
        }

        return matchingItems;
    }, []);
};

const getExpandedNavigationIds = (items, pathname, parentIds = []) => {
    for (const item of items) {
        if (item.path === pathname) {
            return item.children?.length ? [...parentIds, item.id] : parentIds;
        }

        if (item.children?.length) {
            const childMatches = getExpandedNavigationIds(item.children, pathname, [
                ...parentIds,
                item.id,
            ]);

            if (childMatches) {
                return childMatches;
            }
        }
    }

    return null;
};

const Header = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, setTheme } = useThemeState();
    const drawerNavigationRef = useRef(null);
    const activeNavigationRef = useRef(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedNavigation, setExpandedNavigation] = useState([]);
    const [collapsedNavigationByPath, setCollapsedNavigationByPath] = useState({});
    const activeExpandedNavigation =
        getExpandedNavigationIds(siteData.navigation, location.pathname) ?? [];
    const collapsedNavigation =
        collapsedNavigationByPath[location.pathname] ?? EMPTY_NAVIGATION;

    const normalizedSearchQuery = searchQuery.trim().toLowerCase();
    const filteredNavigation = filterNavigation(
        siteData.navigation,
        normalizedSearchQuery,
    );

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

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";

        return () => {
            document.documentElement.style.overflow = previousOverflow;
        };
    }, [isMenuOpen]);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const animationFrame = window.requestAnimationFrame(() => {
            const navigationContainer = drawerNavigationRef.current;
            const activeLink = activeNavigationRef.current;

            if (!navigationContainer || !activeLink) {
                return;
            }

            const containerBounds = navigationContainer.getBoundingClientRect();
            const activeLinkBounds = activeLink.getBoundingClientRect();
            const centeredScrollPosition =
                navigationContainer.scrollTop +
                activeLinkBounds.top -
                containerBounds.top -
                navigationContainer.clientHeight / 2 +
                activeLinkBounds.height / 2;
            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            navigationContainer.scrollTo({
                top: centeredScrollPosition,
                behavior: prefersReducedMotion ? "auto" : "smooth",
            });
        });

        return () => window.cancelAnimationFrame(animationFrame);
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

    const handleExpandNavigation = (itemId) => {
        if (activeExpandedNavigation.includes(itemId)) {
            setCollapsedNavigationByPath((currentNavigation) => {
                const currentCollapsed = currentNavigation[location.pathname] ?? [];
                const nextCollapsed = currentCollapsed.includes(itemId)
                    ? currentCollapsed.filter((currentItem) => currentItem !== itemId)
                    : [...currentCollapsed, itemId];

                return {
                    ...currentNavigation,
                    [location.pathname]: nextCollapsed,
                };
            });

            return;
        }

        setExpandedNavigation((currentItems) =>
            currentItems.includes(itemId)
                ? currentItems.filter((currentItem) => currentItem !== itemId)
                : [...currentItems, itemId],
        );
    };

    const renderExternalLinks = (linkIds, linkData) =>
        linkIds.map((linkId) => {
            const link = linkData[linkId];
            const Icon = profileIcons[linkId] ?? FiExternalLink;
            const isEmailLink = link.href.startsWith("mailto:");

            return (
                <a
                    className={styles.profileLink}
                    href={link.href}
                    key={linkId}
                    target={isEmailLink ? undefined : "_blank"}
                    rel={isEmailLink ? undefined : "noreferrer"}
                    aria-label={link.label}
                    data-title={link.label}
                    tabIndex={isMenuOpen ? 0 : -1}
                >
                    <Icon aria-hidden="true" />
                </a>
            );
        });

    const renderNavigation = (items) => {
        return items.map((item) => {
            const Icon = navigationIcons[item.icon] ?? FiBox;
            const hasChildren = Boolean(item.children?.length);
            const isCurrentPage =
                location.pathname === item.path ||
                (item.path !== "/" &&
                    location.pathname.startsWith(`${item.path}/`));
            const isExpanded =
                normalizedSearchQuery.length > 0 ||
                (activeExpandedNavigation.includes(item.id) &&
                    !collapsedNavigation.includes(item.id)) ||
                expandedNavigation.includes(item.id);
            const ExpandIcon = isExpanded ? FiChevronDown : FiChevronRight;

            const navigationButton = (
                <button
                    className={`${styles.navigationLink} ${isCurrentPage ? styles.navigationLinkActive : ""}`}
                    type="button"
                    ref={location.pathname === item.path ? activeNavigationRef : null}
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-current={isCurrentPage ? "page" : undefined}
                    onClick={() => handleNavigation(item.path)}
                >
                    <Icon className={styles.navigationIcon} aria-hidden="true" />
                    <span className={styles.navigationText}>
                        <span className={styles.navigationLabel}>{item.label}</span>
                        <span className={styles.navigationPath}>{item.path}</span>
                    </span>
                </button>
            );

            if (!hasChildren) {
                return <div key={item.id}>{navigationButton}</div>;
            }

            return (
                <div className={styles.navigationGroup} key={item.id}>
                    <div className={styles.navigationGroupHeader}>
                        {navigationButton}
                        <button
                            className={styles.navigationExpand}
                            type="button"
                            aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                            aria-controls={`navigation-${item.id}`}
                            aria-expanded={isExpanded}
                            tabIndex={isMenuOpen ? 0 : -1}
                            disabled={normalizedSearchQuery.length > 0}
                            onClick={() => handleExpandNavigation(item.id)}
                        >
                            <ExpandIcon aria-hidden="true" />
                        </button>
                    </div>
                    {isExpanded && (
                        <div
                            className={styles.navigationChildren}
                            id={`navigation-${item.id}`}
                        >
                            {renderNavigation(item.children)}
                        </div>
                    )}
                </div>
            );
        });
    };

    return (
        <header className={styles.header}>
            <div className={styles.headerInner}>
                <button
                    className={styles.brand}
                    type="button"
                    onClick={() => handleNavigation(siteData.navigation[0].path)}
                    aria-label={`Go to ${siteData.navigation[0].label}`}
                >
                    <img src={siteData.site.logoPath} alt="" />
                    <span>{siteData.site.brandLabel}</span>
                </button>

                <div className={styles.headerActions}>
                    <div className={styles.themeControl}>
                        <button
                            className={styles.themeToggle}
                            type="button"
                            role="switch"
                            aria-checked={theme === "dark"}
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                            onClick={() =>
                                setTheme(theme === "dark" ? "light" : "dark")
                            }
                        >
                            <span
                                className={`${styles.themeToggleTrack} ${theme === "dark" ? styles.themeToggleTrackDark : ""}`}
                                aria-hidden="true"
                            >
                                <span
                                    className={`${styles.themeToggleThumb} ${theme === "dark" ? styles.themeToggleThumbDark : ""}`}
                                />
                                {theme === "dark" ? (
                                    <FiMoon
                                        className={`${styles.themeToggleIcon} ${styles.themeToggleIconDark}`}
                                    />
                                ) : (
                                    <FiSun
                                        className={`${styles.themeToggleIcon} ${styles.themeToggleIconLight}`}
                                    />
                                )}
                            </span>
                        </button>
                    </div>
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

                    <div className={styles.drawerNavigation} ref={drawerNavigationRef}>
                        <p className={styles.navigationHeading}>Pages</p>

                        {filteredNavigation.length > 0 ? (
                            renderNavigation(filteredNavigation)
                        ) : (
                            <p className={styles.emptySearch}>
                                No pages match “{searchQuery}”.
                            </p>
                        )}
                    </div>

                    <div className={styles.drawerLinkGroups}>
                        <div
                            className={styles.drawerLinkGroup}
                            role="group"
                            aria-label="Profile and social links"
                        >
                            {renderExternalLinks(
                                siteData.footer.sidebarProfileLinkIds,
                                siteData.externalLinks,
                            )}
                        </div>
                        <div className={styles.drawerBottomRow}>
                            <div
                                className={`${styles.drawerLinkGroup} ${styles.drawerSupportLinkGroup}`}
                                role="group"
                                aria-label="Support links"
                            >
                                {renderExternalLinks(
                                    siteData.footer.sidebarSupportLinkIds,
                                    siteData.supportLinks,
                                )}
                            </div>

                            <div className={styles.themeControl}>
                                <button
                                    className={styles.themeToggle}
                                    type="button"
                                    role="switch"
                                    aria-checked={theme === "dark"}
                                    aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                                    tabIndex={isMenuOpen ? 0 : -1}
                                    onClick={() =>
                                        setTheme(theme === "dark" ? "light" : "dark")
                                    }
                                >
                                    <span
                                        className={`${styles.themeToggleTrack} ${theme === "dark" ? styles.themeToggleTrackDark : ""}`}
                                        aria-hidden="true"
                                    >
                                        <span
                                            className={`${styles.themeToggleThumb} ${theme === "dark" ? styles.themeToggleThumbDark : ""}`}
                                        />
                                        {theme === "dark" ? (
                                            <FiMoon
                                                className={`${styles.themeToggleIcon} ${styles.themeToggleIconDark}`}
                                            />
                                        ) : (
                                            <FiSun
                                                className={`${styles.themeToggleIcon} ${styles.themeToggleIconLight}`}
                                            />
                                        )}
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
