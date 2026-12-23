import { ArrowUpRightOutlined, MailOutlined } from "@ant-design/icons";
import { Button, Card, Col, Row, Typography } from "antd";
import { profile } from "../../data/portfolioData.js";
import SectionHeading from "../SectionHeading/index.jsx";
import styles from "./styles.module.css";

const ContactSection = ({ onContact }) => (
    <section className={styles.section} id="contact" aria-labelledby="contact-heading">
        <SectionHeading
            eyebrow="Get in touch"
            title="Have a project in mind?"
            description="If you’d like to talk about an interface, a collaboration, or a role, send a note."
            id="contact-heading"
        />
        <Card className={styles.card} bordered>
            <Row align="middle" gutter={[24, 24]}>
                <Col xs={24} md={15}>
                    <span className={styles.label}>EMAIL</span>
                    <Typography.Link className={styles.email} href={`mailto:${profile.email}`}>
                        <MailOutlined /> {profile.email}
                    </Typography.Link>
                    <Typography.Paragraph className={styles.note}>
                        The contact form opens your email application with a draft ready to send.
                    </Typography.Paragraph>
                </Col>
                <Col xs={24} md={9} className={styles.actionColumn}>
                    <Button type="primary" size="large" icon={<ArrowUpRightOutlined />} onClick={onContact}>
                        Write a message
                    </Button>
                </Col>
            </Row>
        </Card>
    </section>
);

export default ContactSection;
