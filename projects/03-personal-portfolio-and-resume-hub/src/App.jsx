import { useEffect, useState } from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import ContactModal from "./components/ContactModal/index.jsx";
import SiteFooter from "./components/SiteFooter/index.jsx";
import SiteHeader from "./components/SiteHeader/index.jsx";
import Home from "./pages/Home/index.jsx";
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
    const [contactOpen, setContactOpen] = useState(false);

    useEffect(() => {
        document.documentElement.dataset.theme = isDark ? "dark" : "light";
        try {
            window.localStorage.setItem("a2rp-portfolio-theme", isDark ? "dark" : "light");
        } catch {
            // The theme still works for this visit when browser storage is unavailable.
        }
    }, [isDark]);

    return (
        <ConfigProvider theme={themeConfig(isDark)}>
            <AntdApp>
                <div className={styles.shell}>
                    <SiteHeader isDark={isDark} onThemeChange={setIsDark} onContact={() => setContactOpen(true)} />
                    <main className={styles.main}>
                        <Home onContact={() => setContactOpen(true)} />
                    </main>
                    <SiteFooter />
                    <ContactModal open={contactOpen} onCancel={() => setContactOpen(false)} />
                </div>
            </AntdApp>
        </ConfigProvider>
    );
};

export default App;
