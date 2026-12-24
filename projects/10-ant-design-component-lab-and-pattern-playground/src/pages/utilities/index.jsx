import { useState } from "react";
import { App, Card, FloatButton, Mentions, QRCode, Space, Typography, Watermark } from "antd";
import { CustomerServiceOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const Utilities = () => {
    const { message } = App.useApp();
    const [mention, setMention] = useState("");
    return (
        <PageShell eyebrow="COMPONENT CATEGORY" title="Utilities" description="Small utilities that make enterprise interfaces clearer, safer, and easier to use.">
            <div className={styles.grid}>
                <Card title="Floating actions" className={styles.wide}>
                    <Typography.Paragraph>FloatButton keeps a primary utility action available while the user scrolls.</Typography.Paragraph>
                    <FloatButton.Group shape="circle" style={{ position: "relative", inset: "auto" }}>
                        <FloatButton icon={<QuestionCircleOutlined />} tooltip="Help" onClick={() => message.info("Help center opened")} />
                        <FloatButton icon={<CustomerServiceOutlined />} tooltip="Support" onClick={() => message.success("Support request started")} />
                    </FloatButton.Group>
                </Card>
                <Card title="Watermark">
                    <Watermark content="INTERNAL DEMO" className={styles.watermark}><Typography.Title level={4}>Confidential workspace</Typography.Title><Typography.Paragraph>Watermark signals ownership or confidentiality across screenshots and exported views.</Typography.Paragraph></Watermark>
                </Card>
                <Card title="Mentions">
                    <Mentions value={mention} onChange={setMention} options={[{ value: "ashish", label: "Ashish Ranjan" }, { value: "priya", label: "Priya Shah" }, { value: "jordan", label: "Jordan Lee" }]} placeholder="Mention a teammate with @" rows={4} />
                    <Typography.Text type="secondary">Current value: {mention || "none"}</Typography.Text>
                </Card>
                <Card title="Shareable QR code" className={styles.wide}>
                    <Space wrap align="center"><QRCode value="https://ant.design/components/overview/" status="active" /><div><Typography.Title level={4}>Ant Design documentation</Typography.Title><Typography.Paragraph type="secondary">QRCode can share documentation, invite links, or a deployed frontend preview.</Typography.Paragraph></div></Space>
                </Card>
            </div>
        </PageShell>
    );
};

export default Utilities;
