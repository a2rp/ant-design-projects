import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Input } from "antd";
import { CloseOutlined, MenuOutlined, SearchOutlined } from "@ant-design/icons";

import HeaderMenu from "../headerMenu";
import SliderMenu from "../sliderMenu";
import ThemeToggle from "../themeToggle";

import { config } from "../../config";

import styles from "./styles.module.css";

const Header = () => {
    const dialogRef = useRef(null);

    const [search, setSearch] = useState("");
    const [hidden, setHidden] = useState(false);

    const { key } = useLocation();

    const openMenu = () => {
        if (!dialogRef.current.open) {
            dialogRef.current.showModal();
        }
    };

    const closeMenu = () => {
        dialogRef.current?.close();
    };

    const handleBackdropClick = (event) => {
        if (event.target === event.currentTarget) {
            closeMenu();
        }
    };

    useEffect(() => {
        dialogRef.current?.close();
    }, [key]);

    useEffect(() => {
        let previousScrollY = Math.max(0, window.scrollY);

        const handleScroll = () => {
            const currentScrollY = Math.max(0, window.scrollY);

            if (
                dialogRef.current?.open ||
                currentScrollY <= config.settings.headerScrollThreshold
            ) {
                setHidden(false);
            } else if (currentScrollY !== previousScrollY) {
                setHidden(currentScrollY > previousScrollY);
            }

            previousScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <header className={`${styles.wrapper} ${hidden ? styles.hidden : ""}`}>
            <div className={styles.container}>
                <NavLink to="/" className={styles.logo} data-hover="none">
                    <img src={config.assets.logo} alt={config.website.name} />
                    <span>{config.website.name}</span>
                </NavLink>

                <div className={styles.desktopMenu}>
                    <HeaderMenu key={key} />
                </div>

                <div className={styles.actions}>
                    <ThemeToggle />
                    <button
                        type="button"
                        className={styles.menuButton}
                        data-hover="text"
                        aria-haspopup="dialog"
                        aria-controls="main-menu"
                        aria-label="Open menu"
                        title="Open menu"
                        onClick={openMenu}
                    >
                        <MenuOutlined aria-hidden="true" />
                    </button>
                </div>
            </div>

            <dialog
                ref={dialogRef}
                id="main-menu"
                className={styles.drawer}
                aria-labelledby="menu-title"
                onClick={handleBackdropClick}
                onClose={() => setSearch("")}
            >
                <div className={styles.panel}>
                    <div className={styles.heading}>
                        <h2 id="menu-title">Menu</h2>

                        <button
                            type="button"
                            className={styles.closeButton}
                            data-hover="surface"
                            aria-label="Close menu"
                            onClick={closeMenu}
                        >
                            <CloseOutlined aria-hidden="true" />
                        </button>
                    </div>

                    <div className={styles.search}>
                        <Input
                            prefix={<SearchOutlined aria-hidden="true" />}
                            type="search"
                            allowClear
                            className={styles.searchInput}
                            placeholder="Search menu..."
                            aria-label="Search menu"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                    </div>

                    <SliderMenu search={search} onNavigate={closeMenu} />

                    <div className={styles.bottom}>
                        <span>Appearance</span>

                        <ThemeToggle />
                    </div>
                </div>
            </dialog>
        </header>
    );
};

export default Header;
