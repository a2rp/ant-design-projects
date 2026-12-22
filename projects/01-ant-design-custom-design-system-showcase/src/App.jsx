import { useEffect } from "react";
import { ConfigProvider, theme as antTheme } from "antd";
import { useOverlayScrollbars } from "overlayscrollbars-react";
import Header from "./components/header";
import Footer from "./components/footer";
import AppRoutes from "./AppRoutes.jsx";
import useThemeState from "./hooks/useThemeState.js";
import styles from "./App.styles.module.css";

const App = () => {
    const { theme } = useThemeState();
    const isDark = theme === "dark";
    const isHighContrast = theme === "high-contrast";
    const [initializeOverlayScrollbars] = useOverlayScrollbars({
        options: {
            scrollbars: {
                theme: "os-theme-app",
                autoHide: "scroll",
                autoHideDelay: 900,
                autoHideSuspend: true,
            },
        },
        defer: true,
    });

    useEffect(() => {
        initializeOverlayScrollbars({
            target: document.body,
            cancel: {
                nativeScrollbarsOverlaid: false,
                body: false,
            },
        });
    }, [initializeOverlayScrollbars]);

    return (
        <ConfigProvider
            theme={{
                algorithm: isDark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
                cssVar: true,
                token: {
                    colorPrimary: isHighContrast ? "#000000" : "#3157d5",
                    colorText: isDark ? "#f5f5f5" : "#000000",
                    colorTextSecondary: isDark ? "#a1a1a1" : isHighContrast ? "#292929" : "#666666",
                    colorBgBase: isDark ? "#0b0b0c" : "#ffffff",
                    colorBorder: isDark ? "#2c2c2e" : isHighContrast ? "#595959" : "#dddddb",
                    borderRadius: 10,
                },
            }}
        >
            <div className={styles.app} data-site-theme={theme}>
                <Header />

                <main className={styles.appMain}>
                    <AppRoutes />
                </main>

                <Footer />
            </div>
        </ConfigProvider>
    );
};

export default App;
