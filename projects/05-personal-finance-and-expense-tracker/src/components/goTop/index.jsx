import { FloatButton } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";
import { config } from "../../config";

const GoTop = () => (
    <FloatButton.BackTop
        visibilityHeight={config.settings.goTopThreshold}
        icon={<ArrowUpOutlined />}
        tooltip="Back to top"
        aria-label="Scroll to top"
    />
);

export default GoTop;
