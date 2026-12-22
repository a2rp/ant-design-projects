import { useEffect, useState } from "react";
import {
    FiBox,
    FiChevronDown,
    FiChevronRight,
    FiGrid,
    FiLayers,
    FiMoon,
    FiSearch,
    FiSliders,
    FiTool,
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
    moon: FiMoon,
    tools: FiTool,
    layers: FiLayers,
};

const profileIcons = {
    github: FaGithub,
    linkedin: FaLinkedinIn,
    facebook: FaFacebookF,
    youtube: FaYoutube,
    codepen: FaCodepen,
};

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

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedNavigation, setExpandedNavigation] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();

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
        setExpandedNavigation((currentItems) =>
            currentItems.includes(itemId)
                ? currentItems.filter((currentItem) => currentItem !== itemId)
                : [...currentItems, itemId],
        );
    };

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
                expandedNavigation.includes(item.id);
            const ExpandIcon = isExpanded ? FiChevronDown : FiChevronRight;

            const navigationButton = (
                <button
                    className={`${styles.navigationLink} ${isCurrentPage ? styles.navigationLinkActive : ""}`}
                    type="button"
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
                            renderNavigation(filteredNavigation)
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
