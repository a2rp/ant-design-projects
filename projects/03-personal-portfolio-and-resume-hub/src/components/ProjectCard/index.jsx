import { ArrowUpRightOutlined, CodeOutlined } from "@ant-design/icons";
import { Button, Card, Space, Tag, Tooltip, Typography } from "antd";
import styles from "./styles.module.css";

const ProjectCard = ({ project }) => (
    <Card
        className={styles.card}
        cover={
            <div className={styles.preview}>
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span className={styles.category}>{project.category}</span>
            </div>
        }
    >
        <Typography.Title level={3} className={styles.title}>{project.title}</Typography.Title>
        <Typography.Paragraph className={styles.description}>{project.description}</Typography.Paragraph>
        <Space wrap className={styles.tags}>
            {project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
        </Space>
        <div className={styles.actions}>
            <Button type="primary" href={project.liveUrl} target="_blank" rel="noreferrer" icon={<ArrowUpRightOutlined />}>
                View live
            </Button>
            <Tooltip title="View source on GitHub">
                <Button
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    icon={<CodeOutlined />}
                    aria-label={`View ${project.title} source on GitHub`}
                />
            </Tooltip>
        </div>
    </Card>
);

export default ProjectCard;
