import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import ErrorBoundary from "./components/errorBoundary";
import AppDataProvider from "./context/AppDataProvider";
import ThemeProvider from "./context/ThemeProvider";
import App from "./App.jsx";

import "antd/dist/reset.css";
import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <>
        <ThemeProvider>
            <AppDataProvider>
                <ErrorBoundary>
                    <BrowserRouter basename={import.meta.env.BASE_URL}>
                        <App />
                    </BrowserRouter>
                </ErrorBoundary>
            </AppDataProvider>
        </ThemeProvider>
    </>,
);
