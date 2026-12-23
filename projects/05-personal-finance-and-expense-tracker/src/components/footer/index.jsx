import { Layout, Space, Typography } from "antd";
import {
    CoffeeOutlined,
    GithubOutlined,
    HeartOutlined,
    LinkedinOutlined,
    MailOutlined,
    YoutubeOutlined,
} from "@ant-design/icons";
import { NavLink } from "react-router-dom";

import { config } from "../../config";
import styles from "./styles.module.css";

const socialLinks = [
    { label: "Portfolio", href: config.developer.links.portfolio, icon: <HeartOutlined /> },
    { label: "GitHub", href: config.developer.links.github, icon: <GithubOutlined /> },
    { label: "LinkedIn", href: config.developer.links.linkedin, icon: <LinkedinOutlined /> },
    { label: "YouTube", href: config.developer.links.youtube, icon: <YoutubeOutlined /> },
    { label: "Email", href: `mailto:${config.developer.email}`, icon: <MailOutlined /> },
];

const Footer = () => (
    <Layout.Footer className={styles.wrapper}>
        <div className={styles.content}>
            <div className={styles.brand}>
                <NavLink to="/" className={styles.brandLink} aria-label="Ledgerly overview">
                    <img src={config.assets.logo} alt="" />
                    <span>{config.website.name}</span>
                </NavLink>
                <Typography.Text type="secondary">A calm view of your sample finances.</Typography.Text>
            </div>

            <nav className={styles.navigation} aria-label="Footer navigation">
                {config.navigation.map(({ path, label }) => (
                    <NavLink key={path} to={path} end={path === "/"}>{label}</NavLink>
                ))}
            </nav>

            <Space className={styles.social} size="small" aria-label="Developer links">
                {socialLinks.map(({ label, href, icon }) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                        {icon}
                    </a>
                ))}
            </Space>

            <div className={styles.bottom}>
                <Typography.Text type="secondary">© {new Date().getFullYear()} Ledgerly demo. All rights reserved.</Typography.Text>
                <Typography.Text type="secondary">
                    Built by <a href={config.developer.links.portfolio} target="_blank" rel="noreferrer">{config.developer.name}</a>
                </Typography.Text>
                <a className={styles.support} href={config.developer.support.buyMeACoffee} target="_blank" rel="noreferrer">
                    <CoffeeOutlined aria-hidden="true" /> Support
                </a>
            </div>
        </div>
    </Layout.Footer>
);

export default Footer;
