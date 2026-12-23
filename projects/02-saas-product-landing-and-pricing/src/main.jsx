import { App as AntdApp, ConfigProvider } from "antd";
import { createRoot } from "react-dom/client";
import themeConfig from "./theme/themeConfig.js";
import "antd/dist/reset.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <ConfigProvider theme={themeConfig}>
        <AntdApp>
            <App />
        </AntdApp>
    </ConfigProvider>,
);
