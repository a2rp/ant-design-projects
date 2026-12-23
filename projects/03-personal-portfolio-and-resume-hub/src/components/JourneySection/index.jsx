import { Timeline, Typography } from "antd";
import { milestones } from "../../data/portfolioData.js";
import SectionHeading from "../SectionHeading/index.jsx";
import styles from "./styles.module.css";

const JourneySection = () => {
    const items = milestones.map((milestone) => ({
        color: "var(--color-primary)",
        children: (
            <article className={styles.item}>
                <div className={styles.meta}>
                    <span>{milestone.date}</span>
                    <span className={styles.kind}>{milestone.kind}</span>
                </div>
                <Typography.Title level={3} className={styles.title}>{milestone.title}</Typography.Title>
                <Typography.Paragraph className={styles.description}>{milestone.description}</Typography.Paragraph>
            </article>
        ),
    }));

    return (
        <section className={styles.section} id="journey" aria-labelledby="journey-heading">
            <SectionHeading
                eyebrow="Project journey"
                title="A few things I’ve put into practice."
                description="Selected milestones from recent interface and learning projects."
                id="journey-heading"
            />
            <Timeline className={styles.timeline} items={items} />
        </section>
    );
};

export default JourneySection;
