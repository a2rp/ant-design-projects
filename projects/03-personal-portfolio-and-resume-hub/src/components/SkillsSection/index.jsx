import { Card, Col, Row, Tag, Typography } from "antd";
import { skillGroups } from "../../data/portfolioData.js";
import SectionHeading from "../SectionHeading/index.jsx";
import styles from "./styles.module.css";

const SkillsSection = () => (
    <section className={styles.section} id="skills" aria-labelledby="skills-heading">
        <SectionHeading
            eyebrow="Tools and strengths"
            title="A toolkit for building the whole experience."
            description="From page structure to reusable components, these are the technologies and practices behind the work."
            id="skills-heading"
        />
        <Row gutter={[16, 16]}>
            {skillGroups.map((group, index) => (
                <Col key={group.title} xs={24} md={8}>
                    <Card className={styles.card} bordered>
                        <span className={styles.index}>{String(index + 1).padStart(2, "0")}</span>
                        <Typography.Title level={3} className={styles.title}>{group.title}</Typography.Title>
                        <div className={styles.skills}>
                            {group.items.map((skill) => <Tag key={skill}>{skill}</Tag>)}
                        </div>
                    </Card>
                </Col>
            ))}
        </Row>
    </section>
);

export default SkillsSection;
