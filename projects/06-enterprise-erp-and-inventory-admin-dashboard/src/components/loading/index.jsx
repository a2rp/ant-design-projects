import { Spin } from "antd";

const Loading = () => {
    return (
        <div style={{ display: "grid", minHeight: 240, placeItems: "center" }} role="status" aria-label="Loading page">
            <Spin size="large" description="Loading page…" />
        </div>
    );
};

export default Loading;
