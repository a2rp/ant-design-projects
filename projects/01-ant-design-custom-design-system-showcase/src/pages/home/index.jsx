import { ArrowRightOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row, Tag, Typography } from "antd";
import { Link } from "react-router-dom";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const { Paragraph, Title } = Typography;

const learningAreas = siteData.navigation.filter((item) => item.id !== "home");

const Home = () => {
    return (
        <div className={styles.home}>
            <section className={styles.hero} aria-labelledby="home-title">
                <div className={styles.heroCopy}>
                    <Tag className={styles.heroTag}>React + Ant Design learning workspace</Tag>
                    <Title id="home-title" level={1}>Build clear interfaces, one decision at a time.</Title>
                    <Paragraph className={styles.description}>
                        Learn the foundations, explore real Ant Design components, and see how themes and reusable patterns fit together. Every topic includes a plain-language guide, a code example, practice, and official references.
                    </Paragraph>
                    <div className={styles.heroActions}>
                        <Button type="primary" size="large" href="/foundations/design-values" icon={<ArrowRightOutlined />} iconPosition="end">Start with foundations</Button>
                        <Button size="large" href="/components">Browse components</Button>
                    </div>
                </div>
                <Card className={styles.heroCard} bordered={false}>
                    <p className={styles.cardEyebrow}>A practical learning path</p>
                    <Title level={3}>Understand the why, then try the how.</Title>
                    <ul>
                        <li><CheckCircleOutlined /> Start with design foundations and theme tokens.</li>
                        <li><CheckCircleOutlined /> Try interactive component examples.</li>
                        <li><CheckCircleOutlined /> Practice accessible, responsive patterns.</li>
                    </ul>
                </Card>
            </section>

            <section className={styles.areas} aria-labelledby="areas-title">
                <div className={styles.sectionHeading}>
                    <div><p className={styles.eyebrow}>Explore the system</p><Title id="areas-title" level={2}>Choose a learning area</Title></div>
                    <Paragraph>Use the menu to open any individual route, or start with one of these guided sections.</Paragraph>
                </div>
                <Row gutter={[16, 16]}>
                    {learningAreas.map((area, index) => (
                        <Col xs={24} sm={12} xl={6} key={area.id}>
                            <Link className={styles.areaLink} to={area.path}>
                                <Card className={styles.areaCard} hoverable>
                                    <span className={styles.areaNumber}>{String(index + 1).padStart(2, "0")}</span>
                                    <Title level={3}>{area.label}</Title>
                                    <Paragraph>{area.description}</Paragraph>
                                    <span className={styles.areaAction}>Open section <ArrowRightOutlined aria-hidden="true" /></span>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </section>

            <section className={styles.startHere} aria-labelledby="start-title">
                <div>
                    <p className={styles.eyebrow}>Recommended first lesson</p>
                    <Title id="start-title" level={2}>Start with the principles behind the interface.</Title>
                    <Paragraph>Learn why clarity, consistency, useful feedback, and accessibility matter before choosing a component.</Paragraph>
                </div>
                <Button href="/foundations/design-values" icon={<ArrowRightOutlined />} iconPosition="end">Read design values</Button>
            </section>
        </div>
    );
};

export default Home;
