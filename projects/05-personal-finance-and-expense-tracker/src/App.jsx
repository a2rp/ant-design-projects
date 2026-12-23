import { useEffect, useMemo, useState } from "react";
import { App as AntDesignApp, ConfigProvider } from "antd";

import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";
import FinanceProvider from "./state/FinanceProvider";
import { createAntDesignTheme } from "./theme/antdTheme";
import { ThemeContext } from "./theme/ThemeContext";

import styles from "./App.module.css";

const getInitialTheme = () => {
    const currentTheme = document.documentElement.dataset.theme;
    return currentTheme === "dark" ? "dark" : "light";
};

const App = () => {
    const [theme, setTheme] = useState(getInitialTheme);
    const antTheme = useMemo(() => createAntDesignTheme(theme), [theme]);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            window.localStorage.setItem("finance-tracker-theme", theme);
        } catch {
            // The app remains usable when browser storage is unavailable.
        }
        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", theme === "dark" ? "#111318" : "#f5f6f8");
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <ConfigProvider theme={antTheme}>
                <AntDesignApp>
                    <FinanceProvider>
                        <div className={styles.wrapper}>
                            <ScrollToTop />
                            <DocumentTitle />
                            <Header theme={theme} onThemeChange={setTheme} />
                            <main className={styles.main}>
                                <AppRoutes />
                            </main>
                            <Footer />
                            <GoTop />
                        </div>
                    </FinanceProvider>
                </AntDesignApp>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default App;
