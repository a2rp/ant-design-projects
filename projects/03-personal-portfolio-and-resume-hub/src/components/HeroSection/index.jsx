import { ArrowDownOutlined, ArrowUpRightOutlined, DownloadOutlined } from "@ant-design/icons";
import { Button, Col, Row, Space, Tag, Typography } from "antd";
import { profile } from "../../data/portfolioData.js";
import styles from "./styles.module.css";

const HeroSection = ({ onContact }) => (
    <section className={styles.hero} id="home" aria-labelledby="hero-title">
        <Row gutter={[40, 36]} align="middle">
            <Col xs={24} lg={15}>
                <Space size={8} wrap className={styles.eyebrow}>
                    <span className={styles.statusDot} aria-hidden="true" />
                    <span>React · Ant Design · Frontend</span>
                </Space>
                <Typography.Title id="hero-title" level={1} className={styles.title}>
                    {profile.headline}
                </Typography.Title>
                <Typography.Paragraph className={styles.intro}>
                    I&apos;m <strong>{profile.name}</strong>. {profile.introduction}
                </Typography.Paragraph>
                <Space size={12} wrap className={styles.buttons}>
                    <Button type="primary" size="large" icon={<ArrowUpRightOutlined />} onClick={onContact}>
                        Start a conversation
                    </Button>
                    <Button size="large" href="#projects" icon={<ArrowDownOutlined />}>
                        Explore selected work
                    </Button>
                    <Button size="large" href={profile.resume} target="_blank" rel="noreferrer" icon={<DownloadOutlined />}>
                        View resume
                    </Button>
                </Space>
            </Col>
            <Col xs={24} lg={9}>
                <div className={styles.brandPanel}>
                    <div className={styles.orbit} aria-hidden="true" />
                    <img src="/logo.png" alt="A2RP brand mark" className={styles.logo} />
                    <Tag className={styles.brandTag}>A2RP · Personal portfolio</Tag>
                    <p className={styles.panelTitle}>Build with clarity.</p>
                    <p className={styles.panelText}>
                        Real projects, reusable UI, and thoughtful details from idea to interface.
                    </p>
                    <div className={styles.panelIndex} aria-hidden="true">01 / 04</div>
                </div>
            </Col>
        </Row>
    </section>
);

export default HeroSection;
