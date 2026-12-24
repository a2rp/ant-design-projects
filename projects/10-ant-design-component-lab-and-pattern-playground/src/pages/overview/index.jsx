import { NavLink } from "react-router-dom";
import {
    ArrowRightOutlined,
    BgColorsOutlined,
    BuildOutlined,
    DatabaseOutlined,
    EyeOutlined,
    SkinOutlined,
} from "@ant-design/icons";
import {
    Button,
    Card,
    Col,
    Progress,
    Row,
    Space,
    Statistic,
    Tag,
    Typography,
    theme as antdTheme,
} from "antd";

import PageShell from "../../components/pageShell";
import { useDesignSystem } from "../../design-system/DesignSystemContext";

import styles from "./styles.module.css";

const destinations = [
    {
        to: "/studio",
        title: "Tune the live theme",
        description: "Edit seed tokens, algorithm, density, and component values.",
        icon: <BgColorsOutlined />,
        action: "Open Theme Studio",
    },
    {
        to: "/tokens",
        title: "Inspect design tokens",
        description: "Search computed aliases and copy token values.",
        icon: <DatabaseOutlined />,
        action: "Explore tokens",
    },
    {
        to: "/components",
        title: "Preview components",
        description: "Compare interactive controls under your active theme.",
        icon: <EyeOutlined />,
        action: "Open component gallery",
    },
    {
        to: "/presets",
        title: "Manage brand presets",
        description: "Apply, save, import, and export theme configurations.",
        icon: <SkinOutlined />,
        action: "Browse presets",
    },
];

const Overview = () => {
    const { settings } = useDesignSystem();
    const { token } = antdTheme.useToken();
    const seedCount = Object.keys(settings.tokens).length;
    const componentCount = Object.values(settings.components).reduce(
        (total, values) => total + Object.keys(values).length,
        0,
    );
    const tokenCount = Object.keys(token).length;

    return (
        <PageShell
            eyebrow="DESIGN SYSTEM WORKSPACE"
            title="Build a theme that feels like your brand."
            description="Explore Ant Design tokens, compare component states, and keep reusable theme presets together in one live workspace."
        >
            <Row gutter={[16, 16]} className={styles.stats}>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic
                            title="Computed tokens"
                            value={tokenCount}
                            prefix={<DatabaseOutlined />}
                        />
                        <Typography.Text type="secondary">
                            Available from the active theme algorithm
                        </Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic
                            title="Seed values"
                            value={seedCount}
                            prefix={<BuildOutlined />}
                        />
                        <Typography.Text type="secondary">
                            Brand-level tokens in your current theme
                        </Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Statistic
                            title="Component overrides"
                            value={componentCount}
                            prefix={<SkinOutlined />}
                        />
                        <Typography.Text type="secondary">
                            Focused component token customizations
                        </Typography.Text>
                    </Card>
                </Col>
                <Col xs={24} sm={12} xl={6}>
                    <Card className={styles.statCard}>
                        <Typography.Text type="secondary">Active algorithm</Typography.Text>
                        <div className={styles.modeValue}>
                            <Typography.Title level={3}>
                                {settings.mode === "dark" ? "Dark" : "Default"}
                            </Typography.Title>
                            <Tag color={settings.density === "compact" ? "purple" : "blue"}>
                                {settings.density}
                            </Tag>
                        </div>
                        <Progress
                            percent={settings.mode === "dark" ? 100 : 50}
                            showInfo={false}
                            size="small"
                        />
                    </Card>
                </Col>
            </Row>

            <Card className={styles.currentTheme} title="Current brand tokens">
                <Space wrap size={[20, 12]}>
                    <span className={styles.colorLine}>
                        <span
                            className={styles.colorSwatch}
                            style={{ backgroundColor: settings.tokens.colorPrimary }}
                        />
                        <Typography.Text>
                            Primary {settings.tokens.colorPrimary}
                        </Typography.Text>
                    </span>
                    <Typography.Text>
                        Radius: {settings.tokens.borderRadius}px
                    </Typography.Text>
                    <Typography.Text>
                        Control height: {settings.tokens.controlHeight}px
                    </Typography.Text>
                    <Typography.Text>
                        Mode: {settings.mode}
                    </Typography.Text>
                </Space>
            </Card>

            <div className={styles.sectionHeading}>
                <div>
                    <Typography.Title level={2}>Your workspace</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Pick a part of the design system to work on.
                    </Typography.Paragraph>
                </div>
                <NavLink to="/studio">
                    <Button type="primary" icon={<BgColorsOutlined />}>
                        Customize theme
                    </Button>
                </NavLink>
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
