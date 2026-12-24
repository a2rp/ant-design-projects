import { NavLink } from "react-router-dom";
import { ArrowRightOutlined, DatabaseOutlined, FormOutlined, LayoutOutlined, NotificationOutlined, PartitionOutlined, RocketOutlined, ToolOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row, Statistic, Tag, Typography } from "antd";

import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const destinations = [
    {
        to: "/inputs-forms", title: "Inputs & Forms", description: "Validated data entry controls, selectors, uploads, and field states.", icon: <FormOutlined />, action: "Explore forms",
    },
    {
        to: "/data-display", title: "Data Display", description: "Tables, trees, metrics, calendars, timelines, and status patterns.", icon: <DatabaseOutlined />, action: "Explore data display",
    },
    {
        to: "/feedback-overlays", title: "Feedback & Overlays", description: "Messages, notifications, modals, drawers, tours, and confirmations.", icon: <NotificationOutlined />, action: "Explore feedback",
    },
    {
        to: "/navigation", title: "Navigation", description: "Menus, tabs, breadcrumbs, steps, anchors, pagination, and dropdowns.", icon: <PartitionOutlined />, action: "Explore navigation",
    },
    {
        to: "/utilities", title: "Utilities", description: "Watermarks, QR codes, mentions, floating actions, and help affordances.", icon: <ToolOutlined />, action: "Explore utilities",
    },
    {
        to: "/patterns", title: "UI Patterns", description: "Reusable workflows for permissions, tasks, responsive layouts, and onboarding.", icon: <LayoutOutlined />, action: "Explore patterns",
    },
];

const Overview = () => {
    return (
        <PageShell
            eyebrow="ANT DESIGN COMPONENT LAB"
            title="Learn components through working examples."
            description="A frontend-only reference for building clear, responsive, and accessible interfaces with Ant Design."
        >
            <Row gutter={[16, 16]} className={styles.stats}>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}><Statistic title="Routes" value={7} prefix={<RocketOutlined />} /><Typography.Text type="secondary">Focused component categories</Typography.Text></Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}><Statistic title="Interactive demos" value={45} prefix={<FormOutlined />} /><Typography.Text type="secondary">Controls with local state</Typography.Text></Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}><Statistic title="Categories" value={6} prefix={<DatabaseOutlined />} /><Typography.Text type="secondary">Core Ant Design areas</Typography.Text></Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}><Statistic title="Frontend only" value="100%" prefix={<LayoutOutlined />} /><Tag color="blue">No backend</Tag></Card>
                </Col>
            </Row>

            <div className={styles.sectionHeading}>
                <div>
                    <Typography.Title level={2}>Component categories</Typography.Title>
                    <Typography.Paragraph type="secondary">Open a route to explore components and see how they work together.</Typography.Paragraph>
                </div>
                <NavLink to="/patterns"><Button type="primary" icon={<LayoutOutlined />}>Open patterns</Button></NavLink>
            </div>

            <Row gutter={[16, 16]}>
                {destinations.map((item) => (
                    <Col xs={24} md={12} key={item.to}>
                        <Card className={styles.destination}>
                            <div className={styles.destinationIcon}>{item.icon}</div>
                            <Typography.Title level={4}>{item.title}</Typography.Title>
                            <Typography.Paragraph type="secondary">
                                {item.description}
                            </Typography.Paragraph>
                            <NavLink to={item.to}>
                                <Button type="link" icon={<ArrowRightOutlined />}>
                                    {item.action}
                                </Button>
                            </NavLink>
                        </Card>
                    </Col>
                ))}
            </Row>
        </PageShell>
    );
};

export default Overview;
