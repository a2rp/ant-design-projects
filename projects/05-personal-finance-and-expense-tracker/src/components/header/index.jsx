import { useState } from "react";
import { Layout, Button, Space } from "antd";
import { MenuOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";

import HeaderMenu from "../headerMenu";
import SliderMenu from "../sliderMenu";
import ThemeToggle from "../themeToggle";
import { config } from "../../config";
import styles from "./styles.module.css";

const Header = ({ theme, onThemeChange }) => {
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <Layout.Header className={styles.wrapper}>
            <div className={styles.content}>
                <NavLink to="/" className={styles.brand} aria-label="Ledgerly overview">
                    <img src={config.assets.logo} alt="" />
                    <span>{config.website.name}</span>
                </NavLink>
                <HeaderMenu />
                <Space className={styles.actions} size="middle">
                    <ThemeToggle theme={theme} onThemeChange={onThemeChange} />
                    <Button
                        aria-label="Open page navigation"
                        title="Open page navigation"
                        icon={<MenuOutlined />}
                        onClick={() => setDrawerOpen(true)}
                    />
                </Space>
            </div>
            <SliderMenu open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </Layout.Header>
    );
};

export default Header;
