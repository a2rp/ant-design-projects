import { Typography } from "antd";
import styles from "./styles.module.css";

const SectionHeading = ({ eyebrow, title, description, id }) => (
    <div className={styles.heading}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <Typography.Title level={2} id={id} className={styles.title}>
            {title}
        </Typography.Title>
        {description ? <Typography.Paragraph className={styles.description}>{description}</Typography.Paragraph> : null}
    </div>
);

export default SectionHeading;
