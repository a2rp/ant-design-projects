import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { NavLink } from "react-router-dom";
import { TbChevronDown, TbChevronRight } from "react-icons/tb";

import { config } from "../../config";

import styles from "./styles.module.css";

const MenuItems = ({
    items,
    depth = 0,
    openPath,
    setOpenPath,
    visibleCount = Infinity,
}) => {
    const listRef = useRef(null);

    useLayoutEffect(() => {
        if (depth === 0) {
            return;
        }

        const list = listRef.current;
        const anchor = list?.previousElementSibling;

        if (!list || !anchor) {
            return;
        }

        const updatePosition = () => {
            const margin = 8;
            const gap = 8;

            const viewportWidth = document.documentElement.clientWidth;

            const viewportHeight = document.documentElement.clientHeight;

            const anchorRect = anchor.getBoundingClientRect();

            list.style.maxWidth = `${Math.max(
                1,
                viewportWidth - margin * 2,
            )}px`;

            list.style.maxHeight = `${Math.max(
                1,
                viewportHeight - margin * 2,
            )}px`;

            const menuRect = list.getBoundingClientRect();

            let left;
            let top;

            if (depth === 1) {
                const spaceBelow = Math.max(
                    0,
                    viewportHeight - anchorRect.bottom - gap - margin,
                );

                const spaceAbove = Math.max(0, anchorRect.top - gap - margin);

                const openBelow =
                    menuRect.height <= spaceBelow || spaceBelow >= spaceAbove;

                const availableHeight = openBelow ? spaceBelow : spaceAbove;

                list.style.maxHeight = `${Math.max(1, availableHeight)}px`;

                const height = list.getBoundingClientRect().height;

                left = anchorRect.right - menuRect.width;

                top = openBelow
                    ? anchorRect.bottom + gap
                    : anchorRect.top - height - gap;
            } else {
                const spaceRight =
                    viewportWidth - anchorRect.right - gap - margin;

                const spaceLeft = anchorRect.left - gap - margin;

                const openRight =
                    menuRect.width <= spaceRight || spaceRight >= spaceLeft;

                left = openRight
                    ? anchorRect.right + gap
                    : anchorRect.left - menuRect.width - gap;

                top = anchorRect.top;
            }

            const finalRect = list.getBoundingClientRect();

            left = Math.max(
                margin,
                Math.min(left, viewportWidth - finalRect.width - margin),
            );

            top = Math.max(
                margin,
                Math.min(top, viewportHeight - finalRect.height - margin),
            );

            list.style.left = `${left}px`;
            list.style.top = `${top}px`;

            if (depth > 1) {
                const parentList = anchor.parentElement?.parentElement;
                const parentRect = parentList?.getBoundingClientRect();

                const outsideParent =
                    parentRect &&
                    (anchorRect.bottom <= parentRect.top ||
                        anchorRect.top >= parentRect.bottom);

                list.style.visibility = outsideParent ? "hidden" : "";
            }
        };

        updatePosition();

        window.addEventListener("resize", updatePosition);
        window.addEventListener("scroll", updatePosition, true);

        return () => {
            window.removeEventListener("resize", updatePosition);
            window.removeEventListener("scroll", updatePosition, true);
        };
    }, [depth]);

    return (
        <ul
            ref={listRef}
            className={`${styles.list} ${
                depth === 0 ? styles.rootList : styles.submenu
            }`}
        >
            {items.map(({ path, label, children = [] }, index) => {
                const id = path || label;
                const hasChildren = children.length > 0;

                const isOverflow = depth === 0 && index >= visibleCount;

                const isOpen = !isOverflow && openPath[depth] === id;

                const toggleMenu = () => {
                    setOpenPath((previous) =>
                        isOpen
                            ? previous.slice(0, depth)
                            : [...previous.slice(0, depth), id],
                    );
                };

                return (
                    <li
                        key={id}
                        className={styles.item}
                        data-overflow={isOverflow ? "true" : undefined}
                    >
                        <div className={styles.row}>
                            {path && (
                                <NavLink
                                    to={path}
                                    end={path === "/" || !hasChildren}
                                    data-hover="text"
                                    onClick={() => setOpenPath([])}
                                >
                                    {label}
                                </NavLink>
                            )}

                            {hasChildren && (
                                <button
                                    type="button"
                                    className={styles.toggle}
                                    data-hover="text"
                                    aria-label={`${label} submenu`}
                                    aria-expanded={isOpen}
                                    onClick={toggleMenu}
                                >
                                    {!path && <span>{label}</span>}

                                    {depth === 0 ? (
                                        <TbChevronDown aria-hidden="true" />
                                    ) : (
                                        <TbChevronRight aria-hidden="true" />
                                    )}
                                </button>
                            )}
                        </div>

                        {hasChildren && isOpen && (
                            <MenuItems
                                items={children}
                                depth={depth + 1}
                                openPath={openPath}
                                setOpenPath={setOpenPath}
                            />
                        )}
                    </li>
                );
            })}
        </ul>
    );
};

const HeaderMenu = () => {
    const wrapperRef = useRef(null);

    const [openPath, setOpenPath] = useState([]);

    const [visibleCount, setVisibleCount] = useState(config.navigation.length);

    useLayoutEffect(() => {
        const wrapper = wrapperRef.current;
        const list = wrapper?.firstElementChild;

        if (!wrapper || !list) {
            return;
        }

        const items = Array.from(list.children);

        const updateVisibleCount = () => {
            const availableWidth = wrapper.clientWidth;

            const gap = parseFloat(getComputedStyle(list).columnGap) || 0;

            let usedWidth = 0;
            let count = 0;

            for (const item of items) {
                const itemWidth = item.getBoundingClientRect().width;

                const requiredWidth = itemWidth + (count > 0 ? gap : 0);

                if (usedWidth + requiredWidth > availableWidth) {
                    break;
                }

                usedWidth += requiredWidth;
                count++;
            }

            setVisibleCount(count);

            setOpenPath((previous) => {
                if (previous.length === 0) {
                    return previous;
                }

                const activeIndex = config.navigation.findIndex(
                    ({ path, label }) => (path || label) === previous[0],
                );

                return activeIndex >= count ? [] : previous;
            });
        };

        const observer = new ResizeObserver(updateVisibleCount);

        observer.observe(wrapper);

        items.forEach((item) => observer.observe(item));

        updateVisibleCount();

        return () => {
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (!wrapperRef.current?.contains(event.target)) {
                setOpenPath([]);
            }
        };

        const handlePageScroll = () => {
            setOpenPath((previous) => (previous.length > 0 ? [] : previous));
        };

        document.addEventListener("pointerdown", handleOutsideClick);

        window.addEventListener("scroll", handlePageScroll, { passive: true });

        return () => {
            document.removeEventListener("pointerdown", handleOutsideClick);

            window.removeEventListener("scroll", handlePageScroll);
        };
    }, []);

    const handleKeyDown = (event) => {
        if (event.key === "Escape" && openPath.length > 0) {
            event.preventDefault();

            const buttons = wrapperRef.current?.querySelectorAll(
                'button[aria-expanded="true"]',
            );

            buttons?.[buttons.length - 1]?.focus();

            setOpenPath((previous) => previous.slice(0, -1));
        }
    };

    return (
        <nav
            ref={wrapperRef}
            className={styles.wrapper}
            aria-label="Header navigation"
            onKeyDown={handleKeyDown}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setOpenPath([]);
                }
            }}
        >
            <MenuItems
                items={config.navigation}
                openPath={openPath}
                setOpenPath={setOpenPath}
                visibleCount={visibleCount}
            />
        </nav>
    );
};

export default HeaderMenu;
