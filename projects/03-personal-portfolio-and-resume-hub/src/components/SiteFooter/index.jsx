import {
    CodepenOutlined,
    FacebookOutlined,
    GithubOutlined,
    GlobalOutlined,
    LinkedinOutlined,
    YoutubeOutlined,
} from "@ant-design/icons";
import { Typography } from "antd";
import { profile, socialLinks } from "../../data/portfolioData.js";
import styles from "./styles.module.css";

const icons = {
    global: GlobalOutlined,
    github: GithubOutlined,
    linkedin: LinkedinOutlined,
    codepen: CodepenOutlined,
    youtube: YoutubeOutlined,
    facebook: FacebookOutlined,
};

const portfolioUrl = profile.links.find(({ id }) => id === "website")?.url;

const SiteFooter = () => (
    <footer className={styles.footer}>
        <div className={styles.inner}>
            <Typography.Text className={styles.copyright}>
                © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </Typography.Text>
            <nav className={styles.socials} aria-label="Social media links">
                {socialLinks.map(({ id, label, url, icon }) => {
                    const Icon = icons[icon];
                    if (!Icon || id === "repositories") return null;

                    return (
                        <a
                            className={styles.socialLink}
                            href={url}
                            key={id}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={label}
                            title={label}
                        >
                            <Icon aria-hidden="true" />
                        </a>
                    );
                })}
            </nav>
            <a className={styles.backToTop} href="#home">
                Back to top ↑
            </a>
            <Typography.Text className={styles.credit}>
                Built by{" "}
                <a href={portfolioUrl} target="_blank" rel="noreferrer">
                    {profile.name}
                </a>
            </Typography.Text>
        </div>
    </footer>
);

export default SiteFooter;
