import { App as AntdApp, ConfigProvider } from "antd";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import themeConfig from "./theme/themeConfig.js";

createRoot(document.getElementById("root")).render(
    <ConfigProvider theme={themeConfig}>
        <AntdApp>
            <App />
        </AntdApp>
    </ConfigProvider>,
);
