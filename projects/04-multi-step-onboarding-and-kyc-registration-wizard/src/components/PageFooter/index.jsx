import styles from "./styles.module.css";

const PageFooter = () => (
    <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Taskflow Onboarding. All rights reserved.</span>
        <span>
            Built by{" "}
            <a href="https://www.ashishranjan.net/" target="_blank" rel="noreferrer">
                Ashish Ranjan
            </a>
        </span>
    </footer>
);

export default PageFooter;
