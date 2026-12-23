import { ArrowRightOutlined, MenuOutlined } from "@ant-design/icons";
import { Button, Drawer, Space, Typography } from "antd";
import { useState } from "react";
import { brand, navigationLinks } from "../../data/siteData.js";
import styles from "./styles.module.css";

const SiteHeader = ({ onRequestDemo }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => setIsMenuOpen(false);
    const handleRequestDemo = () => {
        closeMenu();
        onRequestDemo();
    };

    return (
        <header className={styles.header} id="top">
            <div className={styles.inner}>
                <a className={styles.brand} href="#top" aria-label={`${brand.name} home`}>
                    <img src="/logo.png" alt="" width="34" height="34" />
                    <span>{brand.name}</span>
                </a>

                <nav className={styles.desktopNavigation} aria-label="Main navigation">
                    {navigationLinks.map((item) => (
                        <a key={item.href} href={item.href}>
                            {item.label}
                        </a>
                    ))}
                </nav>

                <Space className={styles.actions} size="middle">
                    <Button className={styles.desktopAction} onClick={handleRequestDemo}>
                        Request a walkthrough
                        <ArrowRightOutlined />
                    </Button>
                    <Button
                        className={styles.menuButton}
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation-drawer"
                        icon={<MenuOutlined />}
                        onClick={() => setIsMenuOpen(true)}
                    />
                </Space>
            </div>

            <Drawer
                id="mobile-navigation-drawer"
                title={
                    <Typography.Text strong>
                        {brand.name} navigation
                    </Typography.Text>
                }
                placement="right"
                open={isMenuOpen}
                onClose={closeMenu}
                width={320}
            >
                <nav className={styles.mobileNavigation} aria-label="Mobile navigation">
                    {navigationLinks.map((item) => (
                        <a key={item.href} href={item.href} onClick={closeMenu}>
                            {item.label}
                            <ArrowRightOutlined aria-hidden="true" />
                        </a>
                    ))}
                    <Button type="primary" block onClick={handleRequestDemo}>
                        Request a walkthrough
                    </Button>
                </nav>
            </Drawer>
        </header>
    );
};

export default SiteHeader;
