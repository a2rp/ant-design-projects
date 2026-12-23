import {
    AppstoreOutlined,
    CompassOutlined,
    LineChartOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { Card, Typography } from "antd";
import styles from "./styles.module.css";

const featureIcons = {
    Compass: CompassOutlined,
    Appstore: AppstoreOutlined,
    LineChart: LineChartOutlined,
    Team: TeamOutlined,
};

const FeatureCard = ({ feature }) => {
    const Icon = featureIcons[feature.icon] ?? CompassOutlined;

    return (
        <Card className={styles.card}>
            <span className={styles.icon} aria-hidden="true">
                <Icon />
            </span>
            <Typography.Title level={4}>{feature.title}</Typography.Title>
            <Typography.Paragraph>{feature.description}</Typography.Paragraph>
        </Card>
    );
};

export default FeatureCard;
