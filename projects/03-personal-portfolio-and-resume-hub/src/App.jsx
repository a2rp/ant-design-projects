import { useEffect, useState } from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import SiteHeader from "./components/SiteHeader/index.jsx";
import themeConfig from "./theme/themeConfig.js";
import styles from "./App.module.css";

const getInitialTheme = () => {
    try {
        return window.localStorage.getItem("a2rp-portfolio-theme") === "dark";
    } catch {
        return false;
    }
};

const App = () => {
    const [isDark, setIsDark] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = isDark ? "dark" : "light";
        try {
            window.localStorage.setItem("a2rp-portfolio-theme", isDark ? "dark" : "light");
        } catch {
            // The theme still works for this visit when browser storage is unavailable.
        }
    }, [isDark]);

    const openContact = () => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <ConfigProvider theme={themeConfig(isDark)}>
            <AntdApp>
                <div className={styles.shell}>
                    <SiteHeader isDark={isDark} onThemeChange={setIsDark} onContact={openContact} />
                    <main className={styles.main}>
                        <p className={styles.placeholder}>The portfolio sections are being built step by step.</p>
                    </main>
                    <footer className={styles.footer}>© {new Date().getFullYear()} Ashish Ranjan</footer>
                </div>
            </AntdApp>
        </ConfigProvider>
    );
};

export default App;
