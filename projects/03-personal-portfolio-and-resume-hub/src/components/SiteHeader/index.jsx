import { useState } from "react";
import { Anchor, Button, Drawer, Switch } from "antd";
import { MenuOutlined, MoonOutlined, SunOutlined } from "@ant-design/icons";
import { navigation, profile } from "../../data/portfolioData.js";
import styles from "./styles.module.css";

const SiteHeader = ({ isDark, onThemeChange, onContact }) => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <a className={styles.brand} href="#home" aria-label={`${profile.name}, home`}>
                    <img src="/logo.png" alt="" />
                    <span>{profile.name}</span>
                </a>

                <nav className={styles.desktopNav} aria-label="Main navigation">
                    {navigation.map(({ key, href, title }) => (
                        <a href={href} key={key}>{title}</a>
                    ))}
                </nav>

                <div className={styles.actions}>
                    <Switch
                        checked={isDark}
                        onChange={onThemeChange}
                        checkedChildren={<MoonOutlined />}
                        unCheckedChildren={<SunOutlined />}
                        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
                    />
                    <Button className={styles.contactButton} onClick={onContact}>
                        Let&apos;s talk
                    </Button>
                    <Button
                        className={styles.menuButton}
                        icon={<MenuOutlined />}
                        aria-label="Open navigation menu"
                        onClick={() => setDrawerOpen(true)}
                    />
                </div>
            </div>

            <Drawer
                title="Explore"
                placement="right"
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                width={300}
            >
                <Anchor
                    items={navigation}
                    direction="vertical"
                    offsetTop={80}
                    onClick={() => setDrawerOpen(false)}
                />
                <Button type="primary" block className={styles.drawerContact} onClick={() => {
                    setDrawerOpen(false);
                    onContact();
                }}>
                    Contact me
                </Button>
            </Drawer>
        </header>
    );
};

export default SiteHeader;
