import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "antd/dist/reset.css";
import "./theme.css";
import "./index.css";
import App from "./App.jsx";
import ThemeProvider from "./providers/themeProvider/index.jsx";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </BrowserRouter>,
);
