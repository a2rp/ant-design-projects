import { ConfigProvider } from "antd";
import { BrowserRouter } from "react-router-dom";
import ErrorBoundary from "./components/errorBoundary";
import { useTheme } from "./context/ThemeContext";
import { getAntTheme } from "./theme/antdTheme";
import App from "./App.jsx";

export default function ThemedApplication() {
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
