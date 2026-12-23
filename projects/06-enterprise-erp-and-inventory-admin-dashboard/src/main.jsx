import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";

import ErrorBoundary from "./components/errorBoundary";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { ErpDataProvider } from "./context/ErpDataContext";
import { getAntTheme } from "./theme/antdTheme";
import App from "./App.jsx";

import "./theme.css";
import "./index.css";

function ThemedApplication() {
    const { mode } = useTheme();
    return (
        <ConfigProvider theme={getAntTheme(mode)}>
            <ErrorBoundary>
                <BrowserRouter basename={import.meta.env.BASE_URL}>
                    <App />
                </BrowserRouter>
            </ErrorBoundary>
        </ConfigProvider>
    );
}

createRoot(document.getElementById("root")).render(
    <ThemeProvider>
        <ErpDataProvider><ThemedApplication /></ErpDataProvider>
    </ThemeProvider>,
);
