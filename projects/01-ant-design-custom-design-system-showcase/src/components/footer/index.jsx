import styles from "./styles.module.css";

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerInner}>
                <p className={styles.copyright}>
                    &copy; {new Date().getFullYear()} Ant Design Custom Design System Showcase
                </p>
                <p className={styles.credit}>
                    Built by{" "}
                    <a href="https://github.com/a2rp" target="_blank" rel="noreferrer">
                        Ashish Ranjan
                    </a>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
