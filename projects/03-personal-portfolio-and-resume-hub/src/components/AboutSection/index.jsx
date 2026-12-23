import { ArrowRightOutlined, DownloadOutlined } from "@ant-design/icons";
import { Avatar, Badge, Button, Card, Col, Row, Space, Tag, Typography } from "antd";
import { profile } from "../../data/portfolioData.js";
import SectionHeading from "../SectionHeading/index.jsx";
import styles from "./styles.module.css";

const AboutSection = () => (
    <section className={styles.section} id="about" aria-labelledby="about-heading">
        <Row gutter={[40, 24]} align="middle">
            <Col xs={24} md={10}>
                <Badge.Ribbon text="About me" color="#bd4e2e">
                    <Card className={styles.profileCard} bordered>
                        <Avatar className={styles.avatar} shape="square" size={88} src="/profile.png" alt="A2RP profile mark" />
                        <Typography.Title level={3} className={styles.name}>{profile.name}</Typography.Title>
                        <Typography.Text className={styles.role}>{profile.role}</Typography.Text>
                        <div className={styles.divider} />
                        <div className={styles.focusLabel}>Current focus</div>
                        <p className={styles.focus}>React interfaces, Ant Design, and reusable UI patterns.</p>
                        <Button
                            href={profile.resume}
                            target="_blank"
                            rel="noreferrer"
                            icon={<DownloadOutlined />}
                            className={styles.resumeButton}
                        >
                            Open resume
                        </Button>
                    </Card>
                </Badge.Ribbon>
            </Col>
            <Col xs={24} md={14}>
                <SectionHeading
                    eyebrow="A little about me"
                    title="Good interfaces make complex work feel simple."
                    id="about-heading"
                    description="I care about the details that help people understand what to do next."
                />
                <div className={styles.copy}>
                    {profile.about.map((paragraph) => (
                        <Typography.Paragraph key={paragraph}>{paragraph}</Typography.Paragraph>
                    ))}
                </div>
                <Space wrap className={styles.tags}>
                    <Tag>React</Tag>
                    <Tag>Ant Design</Tag>
                    <Tag>Responsive UI</Tag>
                    <Tag>Accessibility</Tag>
                </Space>
                <Button type="link" href="#projects" icon={<ArrowRightOutlined />} className={styles.workLink}>
                    See selected projects
                </Button>
            </Col>
        </Row>
    </section>
);

export default AboutSection;
