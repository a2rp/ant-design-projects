import { Menu } from "antd";
import { NavLink, useLocation } from "react-router-dom";

import { config } from "../../config";
import styles from "./styles.module.css";

const HeaderMenu = () => {
    const { pathname } = useLocation();
    const items = config.navigation.map(({ path, label, icon: Icon }) => ({
        key: path,
        icon: <Icon aria-hidden="true" />,
        label: <NavLink to={path} end={path === "/"}>{label}</NavLink>,
    }));

    return (
        <nav className={styles.wrapper} aria-label="Main navigation">
            <Menu className={styles.menu} mode="horizontal" selectedKeys={[pathname]} items={items} />
        </nav>
    );
};

export default HeaderMenu;
