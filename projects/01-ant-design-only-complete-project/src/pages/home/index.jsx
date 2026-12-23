import { ArrowRightOutlined, AppstoreOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row, Space, Statistic, Tag, Typography } from "antd";
import { NavLink } from "react-router-dom";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const navigationById = Object.fromEntries(
    siteData.navigation.map((item) => [item.id, item]),
);
const componentCategories = navigationById.components.children;
const componentCount = componentCategories.reduce(
    (total, category) => total + category.children.length,
    0,
);

const Home = () => {
    return (
        <div className={styles.home}>
            <section className={styles.hero} aria-labelledby="home-title">
                <div className={styles.heroCopy}>
                    <Tag bordered={false}>Interactive component reference</Tag>
                    <Typography.Title id="home-title" level={1}>
                        Explore Ant Design, one component at a time.
                    </Typography.Title>
                    <Typography.Paragraph>
                        Learn the design foundations, compare component patterns, and try
                        practical examples. Every topic has its own route and a clear path
                        back to its category.
                    </Typography.Paragraph>
                    <Space wrap>
                        <NavLink to="/components">
                            <Button type="primary" size="large">
                                Browse components
                            </Button>
                        </NavLink>
                        <NavLink to="/foundations">
                            <Button size="large">Start with foundations</Button>
                        </NavLink>
                    </Space>
                </div>
                <Card className={styles.summaryCard}>
                    <Typography.Text type="secondary">REFERENCE COVERAGE</Typography.Text>
                    <Statistic title="Core components" value={componentCount} />
                    <Typography.Paragraph>
                        Across {componentCategories.length} categories, with foundations,
                        theming, and practical guides alongside.
                    </Typography.Paragraph>
                    <NavLink to="/components">
                        Open the component directory <ArrowRightOutlined />
                    </NavLink>
                </Card>
            </section>

            <section className={styles.directory} aria-labelledby="directory-title">
                <div className={styles.sectionHeading}>
                    <div>
                        <Typography.Text type="secondary">LEARNING AREAS</Typography.Text>
                        <Typography.Title id="directory-title" level={2}>
                            Choose a place to begin
                        </Typography.Title>
                    </div>
                    <Typography.Paragraph>
                        Open a category to browse its individual lessons and component
                        routes.
                    </Typography.Paragraph>
                </div>

                <Row gutter={[16, 16]}>
                    {siteData.navigation.slice(1).map((item, index) => (
                        <Col key={item.id} xs={24} sm={12} xl={8}>
                            <Card className={styles.directoryCard} hoverable>
                                <NavLink to={item.path}>
                                    <span className={styles.cardNumber}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <Typography.Title level={3}>
                                        <AppstoreOutlined aria-hidden="true" /> {item.label}
                                    </Typography.Title>
                                    <Typography.Paragraph>
                                        {item.description}
                                    </Typography.Paragraph>
                                    <Typography.Text strong>
                                        Open section <ArrowRightOutlined />
                                    </Typography.Text>
                                </NavLink>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </section>
        </div>
    );
};

export default Home;
