import { createRoot } from "react-dom/client";
import { ThemeProvider } from "./context/ThemeContext";
import { ErpDataProvider } from "./context/ErpDataContext";
import ThemedApplication from "./ThemedApplication";

import "./theme.css";
import "./index.css";

createRoot(document.getElementById("root")).render(
    <ThemeProvider>
        <ErpDataProvider><ThemedApplication /></ErpDataProvider>
    </ThemeProvider>,
);
