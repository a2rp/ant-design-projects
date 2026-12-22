import styles from "./styles.module.css";
import siteData from "../../data/siteData.json";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerInner}>
                <p className={styles.copyright}>
                    &copy; {new Date().getFullYear()} {siteData.footer.copyrightText}
                </p>
                <p className={styles.credit}>
                    {siteData.footer.builtByText}{" "}
                    <a
                        href={siteData.externalLinks[siteData.footer.profileLinkId].href}
                        target="_blank"
                        rel="noreferrer"
                    >
                        {siteData.footer.authorName}
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
