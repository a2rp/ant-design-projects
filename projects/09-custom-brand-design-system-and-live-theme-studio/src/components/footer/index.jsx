import { NavLink } from "react-router-dom";
import {
    CodepenOutlined,
    FacebookOutlined,
    GithubOutlined,
    GlobalOutlined,
    HeartOutlined,
    LinkedinOutlined,
    MailOutlined,
    YoutubeOutlined,
} from "@ant-design/icons";

import { config } from "../../config";

import styles from "./styles.module.css";

const { website, assets, developer, navigation } = config;

const socialLinks = [
    {
        label: "Portfolio",
        href: developer.links.portfolio,
        icon: <GlobalOutlined />,
    },
    {
        label: "GitHub",
        href: developer.links.github,
        icon: <GithubOutlined />,
    },
    {
        label: "LinkedIn",
        href: developer.links.linkedin,
        icon: <LinkedinOutlined />,
    },
    {
        label: "Facebook",
        href: developer.links.facebook,
        icon: <FacebookOutlined />,
    },
    {
        label: "YouTube",
        href: developer.links.youtube,
        icon: <YoutubeOutlined />,
    },
    {
        label: "CodePen",
        href: developer.links.codepen,
        icon: <CodepenOutlined />,
    },
    {
        label: "Email",
        href: `mailto:${developer.email}`,
        icon: <MailOutlined />,
    },
];

const FooterLinks = ({ items }) => {
    return (
        <ul className={styles.list}>
            {items.map(({ path, label, children = [] }) => (
                <li key={path || label}>
                    {path ? (
                        <NavLink to={path} end data-hover="text">
                            {label}
                        </NavLink>
                    ) : (
                        <span>{label}</span>
                    )}

                    {children.length > 0 && <FooterLinks items={children} />}
                </li>
            ))}
        </ul>
    );
};

const Footer = () => {
    const quickLinks = navigation
        .filter(({ path }) => Boolean(path))
        .map(({ path, label }) => ({
            path,
            label,
        }));

    const groups = navigation.filter(({ children }) => children?.length > 0);

    return (
        <footer className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.top}>
                    <div className={styles.brand}>
                        <NavLink
                            to="/"
                            className={styles.logo}
                            data-hover="none"
                        >
                            <img src={assets.logo} alt={website.name} />
                        </NavLink>

                        <h2>{website.name}</h2>

                        <p>{website.description}</p>

                        <div className={styles.socialLinks}>
                            {socialLinks.map(({ label, href, icon }) => (
                                <a
                                    key={label}
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}
                                    title={label}
                                    data-hover="surface"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    <nav
                        className={styles.navigation}
                        aria-label="Footer navigation"
                    >
                        <div className={styles.column}>
                            <h3>Quick Links</h3>

                            <FooterLinks items={quickLinks} />
                        </div>

                        {groups.map(({ path, label, children }) => (
                            <div key={path || label} className={styles.column}>
                                <h3>{label}</h3>

                                <FooterLinks items={children} />
                            </div>
                        ))}
                    </nav>
                </div>

                <div className={styles.bottom}>
                    <div className={styles.copyright}>
                        <p>
                            &copy; {new Date().getFullYear()} All rights
                            reserved.
                        </p>
                    </div>

                    <div className={styles.developer}>
                        <p>
                            Developed by{" "}
                            <a
                                href={developer.links.portfolio}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-hover="text"
                            >
                                {developer.name}
                            </a>
                        </p>

                        <a
                            href={developer.support.page}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.support}
                            data-hover="text"
                        >
                            <HeartOutlined aria-hidden="true" />

                            <span>Support</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
