import {
    ArrowRightOutlined,
    CheckCircleFilled,
    ClockCircleOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import {
    Button,
    Card,
    Col,
    Progress,
    Row,
    Segmented,
    Space,
    Tag,
    Typography,
} from "antd";
import { useState } from "react";
import DemoRequestModal from "../../components/DemoRequestModal/index.jsx";
import FaqSection from "../../components/FaqSection/index.jsx";
import FeatureCard from "../../components/FeatureCard/index.jsx";
import PricingCard from "../../components/PricingCard/index.jsx";
import SiteFooter from "../../components/SiteFooter/index.jsx";
import SiteHeader from "../../components/SiteHeader/index.jsx";
import {
    faqItems,
    featureItems,
    heroContent,
    pricingPlans,
    workflowSteps,
} from "../../data/siteData.js";
import styles from "./styles.module.css";

const Home = () => {
    const [billingCycle, setBillingCycle] = useState("monthly");
    const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState();

    const openDemoModal = (planName) => {
        setSelectedPlan(planName);
        setIsDemoModalOpen(true);
    };
    const closeDemoModal = () => {
        setIsDemoModalOpen(false);
        setSelectedPlan(undefined);
    };

    return (
        <div className={styles.page}>
            <SiteHeader onRequestDemo={openDemoModal} />

            <main>
                <section className={styles.heroSection} aria-labelledby="hero-title">
                    <div className={styles.heroCopy}>
                        <Tag className={styles.heroTag}>{heroContent.eyebrow}</Tag>
                        <Typography.Title id="hero-title" level={1}>
                            {heroContent.title}
                        </Typography.Title>
                        <Typography.Paragraph className={styles.heroDescription}>
                            {heroContent.description}
                        </Typography.Paragraph>
                        <Space wrap size="middle">
                            <Button type="primary" size="large" onClick={openDemoModal}>
                                {heroContent.primaryAction}
                                <ArrowRightOutlined />
                            </Button>
                            <Button href="#features" size="large">
                                {heroContent.secondaryAction}
                            </Button>
                        </Space>
                        <Typography.Text className={styles.heroNote}>
                            {heroContent.note}
                        </Typography.Text>
                    </div>

                    <Card className={styles.previewCard} bordered={false}>
                        <div className={styles.previewHeading}>
                            <div>
                                <Typography.Text type="secondary">TEAM WORKSPACE</Typography.Text>
                                <Typography.Title level={4}>Website refresh</Typography.Title>
                            </div>
                            <Tag color="blue">On track</Tag>
                        </div>
                        <div className={styles.previewTask}>
                            <CheckCircleFilled />
                            <span>Confirm page structure</span>
                            <Tag>Done</Tag>
                        </div>
                        <div className={styles.previewTask}>
                            <ClockCircleOutlined />
                            <span>Review new copy</span>
                            <Tag color="processing">In progress</Tag>
                        </div>
                        <div className={styles.previewTask}>
                            <TeamOutlined />
                            <span>Prepare launch checklist</span>
                            <Tag>Next</Tag>
                        </div>
                        <div className={styles.previewProgress}>
                            <div>
                                <Typography.Text strong>Project progress</Typography.Text>
                                <Typography.Text type="secondary">68%</Typography.Text>
                            </div>
                            <Progress percent={68} showInfo={false} />
                        </div>
                    </Card>
                </section>

                <section
                    id="features"
                    className={styles.section}
                    aria-labelledby="features-title"
                >
                    <div className={styles.sectionHeading}>
                        <Typography.Text className={styles.eyebrow}>
                            A workspace that stays clear
                        </Typography.Text>
                        <Typography.Title id="features-title" level={2}>
                            Good work starts with a clear next step.
                        </Typography.Title>
                        <Typography.Paragraph>
                            Keep the details close to the work and give the whole team a shared
                            view of what matters now.
                        </Typography.Paragraph>
                    </div>
                    <Row gutter={[20, 20]}>
                        {featureItems.map((feature) => (
                            <Col key={feature.title} xs={24} sm={12} lg={6}>
                                <FeatureCard feature={feature} />
                            </Col>
                        ))}
                    </Row>
                </section>

                <section
                    id="workflow"
                    className={`${styles.section} ${styles.workflowSection}`}
                    aria-labelledby="workflow-title"
                >
                    <div className={styles.sectionHeading}>
                        <Typography.Text className={styles.eyebrow}>
                            From idea to done
                        </Typography.Text>
                        <Typography.Title id="workflow-title" level={2}>
                            A simple rhythm for moving work forward.
                        </Typography.Title>
                    </div>
                    <Row gutter={[20, 20]}>
                        {workflowSteps.map((step) => (
                            <Col key={step.number} xs={24} md={8}>
                                <Card className={styles.workflowCard}>
                                    <Typography.Text className={styles.stepNumber}>
                                        {step.number}
                                    </Typography.Text>
                                    <Typography.Title level={4}>{step.title}</Typography.Title>
                                    <Typography.Paragraph>{step.description}</Typography.Paragraph>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </section>

                <section
                    id="pricing"
                    className={styles.section}
                    aria-labelledby="pricing-title"
                >
                    <div className={styles.pricingHeading}>
                        <div className={styles.sectionHeading}>
                            <Typography.Text className={styles.eyebrow}>
                                Straightforward plans
                            </Typography.Text>
                            <Typography.Title id="pricing-title" level={2}>
                                Choose a plan that fits your team.
                            </Typography.Title>
                            <Typography.Paragraph>
                                Start small, then choose more room as your work grows.
                            </Typography.Paragraph>
                        </div>
                        <Segmented
                            aria-label="Billing period"
                            value={billingCycle}
                            onChange={setBillingCycle}
                            options={[
                                { label: "Monthly", value: "monthly" },
                                { label: "Annual", value: "annual" },
                            ]}
                        />
                    </div>
                    <Row gutter={[20, 20]} align="stretch">
                        {pricingPlans.map((plan) => (
                            <Col key={plan.name} xs={24} md={8}>
                                <PricingCard
                                    plan={plan}
                                    billingCycle={billingCycle}
                                    onSelect={openDemoModal}
                                />
                            </Col>
                        ))}
                    </Row>
                    <Typography.Paragraph className={styles.pricingNote}>
                        Prices are sample content for this front-end project. No purchase or
                        subscription is processed.
                    </Typography.Paragraph>
                </section>

                <FaqSection items={faqItems} />

                <section
                    id="contact"
                    className={styles.finalCta}
                    aria-labelledby="contact-title"
                >
                    <div>
                        <Typography.Text className={styles.eyebrow}>
                            Ready for a clearer week?
                        </Typography.Text>
                        <Typography.Title id="contact-title" level={2}>
                            Give your team one place to move work forward.
                        </Typography.Title>
                        <Typography.Paragraph>
                            See how a shared view can make priorities and progress easier to
                            follow.
                        </Typography.Paragraph>
                    </div>
                    <Button type="primary" size="large" onClick={openDemoModal}>
                        Request a walkthrough
                        <ArrowRightOutlined />
                    </Button>
                </section>
            </main>

            <SiteFooter />
            <DemoRequestModal
                open={isDemoModalOpen}
                onClose={closeDemoModal}
                planName={selectedPlan}
            />
        </div>
    );
};

export default Home;
