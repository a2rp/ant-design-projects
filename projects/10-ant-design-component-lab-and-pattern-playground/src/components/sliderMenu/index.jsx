import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    AppstoreOutlined,
    BgColorsOutlined,
    DownOutlined,
    FolderOutlined,
    HomeOutlined,
    RightOutlined,
    SkinOutlined,
    TagsOutlined,
} from "@ant-design/icons";

import { config } from "../../config";

import styles from "./styles.module.css";

const icons = {
    "/": <HomeOutlined aria-hidden="true" />,
    "/studio": <BgColorsOutlined aria-hidden="true" />,
    "/tokens": <TagsOutlined aria-hidden="true" />,
    "/components": <AppstoreOutlined aria-hidden="true" />,
    "/presets": <SkinOutlined aria-hidden="true" />,
};

const filterNavigation = (items, search) => {
    if (!search) {
        return items;
    }

    return items.flatMap((item) => {
        const matches = item.label.toLowerCase().includes(search);

        if (matches) {
            return [item];
        }

        const children = filterNavigation(item.children || [], search);

        return children.length > 0 ? [{ ...item, children }] : [];
    });
};

const hasActiveRoute = (items, pathname) => {
    return items.some(
        ({ path, children = [] }) =>
            path === pathname || hasActiveRoute(children, pathname),
    );
};

const MenuItem = ({ item, searching, pathname, onNavigate }) => {
    const { path, label, children = [] } = item;

    const hasChildren = children.length > 0;

    const [expanded, setExpanded] = useState(
        searching || hasActiveRoute(children, pathname),
    );

    const icon =
        icons[path] ||
        (hasChildren ? <FolderOutlined aria-hidden="true" /> : <TagsOutlined aria-hidden="true" />);

    const toggleMenu = () => {
        setExpanded((previous) => !previous);
    };

    return (
        <li className={styles.item}>
            <div className={styles.row}>
                {path ? (
                    <NavLink
                        to={path}
                        end={path === "/" || !hasChildren}
                        data-hover="text"
                        onClick={onNavigate}
                    >
                        {icon}

                        <span>{label}</span>
                    </NavLink>
                ) : (
                    <button
                        type="button"
                        className={styles.groupButton}
                        data-hover="text"
                        aria-expanded={expanded}
                        onClick={toggleMenu}
                    >
                        {icon}

                        <span>{label}</span>

                        {expanded ? (
                            <DownOutlined aria-hidden="true" />
                        ) : (
                            <RightOutlined aria-hidden="true" />
                        )}
                    </button>
                )}

                {path && hasChildren && (
                    <button
                        type="button"
                        className={styles.toggle}
                        data-hover="text"
                        aria-label={`${label} submenu`}
                        aria-expanded={expanded}
                        onClick={toggleMenu}
                    >
                        {expanded ? (
                            <DownOutlined aria-hidden="true" />
                        ) : (
                            <RightOutlined aria-hidden="true" />
                        )}
                    </button>
                )}
            </div>

            {hasChildren && expanded && (
                <MenuItems
                    items={children}
                    searching={searching}
                    pathname={pathname}
                    onNavigate={onNavigate}
                    nested
                />
            )}
        </li>
    );
};

const MenuItems = ({
    items,
    searching,
    pathname,
    onNavigate,
    nested = false,
}) => {
    return (
        <ul className={`${styles.list} ${nested ? styles.nested : ""}`}>
            {items.map((item) => (
                <MenuItem
                    key={item.path || item.label}
                    item={item}
                    searching={searching}
                    pathname={pathname}
                    onNavigate={onNavigate}
                />
            ))}
        </ul>
    );
};

const SliderMenu = ({ search = "", onNavigate }) => {
    const { pathname } = useLocation();

    const query = search.trim().toLowerCase();

    const items = filterNavigation(config.navigation, query);

    return (
        <nav className={styles.wrapper} aria-label="Slider navigation">
            {items.length > 0 ? (
                <MenuItems
                    key={`${pathname}:${query}`}
                    items={items}
                    searching={Boolean(query)}
                    pathname={pathname}
                    onNavigate={onNavigate}
                />
            ) : (
                <p className={styles.empty}>No matching pages found.</p>
            )}
        </nav>
    );
};

export default SliderMenu;
