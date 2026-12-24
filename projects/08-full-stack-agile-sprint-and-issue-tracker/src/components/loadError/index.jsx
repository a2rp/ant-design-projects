import { Alert, Button } from "antd";
import { ReloadOutlined } from "@ant-design/icons";

const LoadError = ({ error, onRetry }) => (
    <Alert
        type="error"
        showIcon
        message="This view could not be loaded"
        description={error}
        action={<Button size="small" icon={<ReloadOutlined />} onClick={onRetry}>Try again</Button>}
    />
);

export default LoadError;
