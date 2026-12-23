import { Typography } from "antd";
import { brand, footerLinks } from "../../data/siteData.js";
import styles from "./styles.module.css";

const SiteFooter = () => (
    <footer className={styles.footer}>
        <div className={styles.inner}>
            <div className={styles.identity}>
                <a className={styles.brand} href="#top" aria-label={`${brand.name} home`}>
                    <img src="/logo.png" alt="" width="32" height="32" />
                    <span>{brand.name}</span>
                </a>
                <Typography.Text type="secondary">
                    A sample landing page for clearer team project work.
                </Typography.Text>
            </div>

            <nav className={styles.links} aria-label="Footer navigation">
                {footerLinks.map((link) => (
                    <a
                        key={link.href}
                        href={link.href}
                        {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                        {link.label}
                    </a>
                ))}
            </nav>

            <Typography.Text className={styles.copyright} type="secondary">
                © {new Date().getFullYear()} {brand.name}. Sample project interface.
            </Typography.Text>
        </div>
    </footer>
);

export default SiteFooter;
