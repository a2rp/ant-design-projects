import { useState } from "react";
import { Anchor, Breadcrumb, Card, Dropdown, Menu, Pagination, Segmented, Space, Steps, Tabs, Typography } from "antd";
import { DownOutlined, HomeOutlined, SettingOutlined } from "@ant-design/icons";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const Navigation = () => {
    const [section, setSection] = useState("overview");
    const [step, setStep] = useState(1);
    return (
        <PageShell eyebrow="COMPONENT CATEGORY" title="Navigation" description="Guide users through information architecture, workflows, and contextual actions.">
            <div className={styles.grid}>
                <Card title="Menu and breadcrumbs" className={styles.wide}>
                    <Breadcrumb items={[{ title: <HomeOutlined /> }, { title: "Components" }, { title: "Navigation" }]} />
                    <Menu mode="horizontal" selectedKeys={[section]} onClick={({ key }) => setSection(key)} items={[{ key: "overview", label: "Overview" }, { key: "guides", label: "Guides" }, { key: "settings", label: "Settings", icon: <SettingOutlined /> }]} />
                    <Typography.Paragraph type="secondary">Selected section: {section}</Typography.Paragraph>
                </Card>
                <Card title="Tabs and segmented control">
                    <Tabs defaultActiveKey="1" items={[{ key: "1", label: "Design", children: "Design documentation" }, { key: "2", label: "Code", children: "Implementation notes" }, { key: "3", label: "Review", children: "Review checklist" }]} />
                    <Segmented block options={["Daily", "Weekly", "Monthly"]} defaultValue="Weekly" />
                </Card>
                <Card title="Workflow steps">
                    <Steps current={step} size="small" items={[{ title: "Details" }, { title: "Review" }, { title: "Publish" }]} />
                    <Space style={{ marginTop: 20 }}><button type="button" className="ant-btn" disabled={step === 0} onClick={() => setStep((value) => value - 1)}>Back</button><button type="button" className="ant-btn ant-btn-primary" onClick={() => setStep((value) => Math.min(2, value + 1))}>{step === 2 ? "Complete" : "Next"}</button></Space>
                </Card>
                <Card title="Pagination and dropdown" className={styles.wide}>
                    <Space wrap><Pagination defaultCurrent={1} total={80} showSizeChanger /><Dropdown menu={{ items: [{ key: "duplicate", label: "Duplicate" }, { key: "archive", label: "Archive" }, { key: "delete", label: "Delete" }] }}><button type="button" className="ant-btn">More actions <DownOutlined /></button></Dropdown></Space>
                </Card>
                <Card title="Anchor navigation" className={styles.wide}>
                    <Anchor className={styles.anchor} items={[{ key: "intro", href: "#intro", title: "Introduction" }, { key: "usage", href: "#usage", title: "Usage" }, { key: "accessibility", href: "#accessibility", title: "Accessibility" }]} />
                    <Typography.Paragraph id="intro"><Typography.Text strong>Introduction.</Typography.Text> Anchors help users scan long pages.</Typography.Paragraph>
                    <Typography.Paragraph id="usage"><Typography.Text strong>Usage.</Typography.Text> Keep labels short and meaningful.</Typography.Paragraph>
                    <Typography.Paragraph id="accessibility"><Typography.Text strong>Accessibility.</Typography.Text> Preserve keyboard focus and visible active states.</Typography.Paragraph>
                </Card>
            </div>
        </PageShell>
    );
};

export default Navigation;
