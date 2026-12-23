import { createContext, useEffect, useMemo, useState } from "react";
import { App as AntDesignApp, ConfigProvider } from "antd";

import Header from "./components/header";
import Footer from "./components/footer";
import ScrollToTop from "./components/scrollToTop";
import GoTop from "./components/goTop";
import DocumentTitle from "./components/documentTitle";
import AppRoutes from "./AppRoutes";
import { createAntDesignTheme } from "./theme/antdTheme";

import styles from "./App.module.css";

export const ThemeContext = createContext({ theme: "light", setTheme: () => {} });

const getInitialTheme = () => {
    const currentTheme = document.documentElement.dataset.theme;

    if (currentTheme === "dark" || currentTheme === "light") {
        return currentTheme;
    }

    return "light";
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
                    <div className={styles.wrapper}>
                        <ScrollToTop />
                        <DocumentTitle />

                        <Header />

                        <main className={styles.main}>
                            <AppRoutes />
                        </main>

                        <Footer />

                        <GoTop />
                    </div>
                </AntDesignApp>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default App;
