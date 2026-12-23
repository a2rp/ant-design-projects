import { Button, Card, Col, Descriptions, Popconfirm, Row, Space, Switch, Typography, message } from "antd";
import { useErpData } from "../../context/ErpDataContext";
import { useTheme } from "../../context/ThemeContext";
import PageHeader from "../../components/pageHeader";

export default function SettingsPage() {
    const { products, orders, resetDemo } = useErpData();
    const { mode, toggleTheme } = useTheme();
    const [messageApi, contextHolder] = message.useMessage();
    const restore = () => {
        resetDemo();
        messageApi.success("The original demo data has been restored.");
    };
    return (
        <>
            {contextHolder}
            <PageHeader title="Settings" description="Manage this sample workspace and its local appearance preferences." breadcrumb={[{ label: "Settings" }]} />
            <Row gutter={[16, 16]}>
                <Col xs={24} xl={14}><Card title="Workspace"><Descriptions column={1} bordered size="small"><Descriptions.Item label="Workspace name">Northstar ERP demo</Descriptions.Item><Descriptions.Item label="Environment">Browser-only sample application</Descriptions.Item><Descriptions.Item label="Data storage">Saved in this browser’s local storage</Descriptions.Item><Descriptions.Item label="Current records">{products.length} products · {orders.length} orders</Descriptions.Item></Descriptions></Card></Col>
                <Col xs={24} xl={10}><Card title="Appearance"><Space direction="vertical" size="middle"><Typography.Text>Use the switch to change the color theme. Your choice is saved in this browser.</Typography.Text><Space><span>Dark theme</span><Switch checked={mode === "dark"} onChange={toggleTheme} /></Space></Space></Card></Col>
                <Col span={24}><Card title="Demo data" extra={<Popconfirm title="Restore original sample data?" description="This removes changes you made in this browser." okText="Restore data" cancelText="Keep my data" onConfirm={restore}><Button danger>Reset demo data</Button></Popconfirm>}><Typography.Paragraph type="secondary">Creating products, adjusting stock, adding categories, or changing order statuses updates the data stored locally in this browser. This project has no server or shared account.</Typography.Paragraph></Card></Col>
            </Row>
        </>
    );
}
