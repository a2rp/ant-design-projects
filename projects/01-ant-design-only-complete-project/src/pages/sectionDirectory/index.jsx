import { useState } from "react";
import { Breadcrumb, Card, Col, Empty, Input, Row, Tag, Typography } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const SectionDirectory = () => {
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState("");
    const section = siteData.navigation.find((item) => item.path === location.pathname);
    const topics = section?.children ?? [];
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const filteredTopics = topics.filter((item) =>
        [item.label, item.description, item.path]
            .join(" ")
            .toLowerCase()
            .includes(normalizedSearch),
    );

    if (!section) {
        return <Empty description="This learning area is not available." />;
    }

    return (
        <div className={styles.page}>
            <Breadcrumb
                items={[
                    { title: <NavLink to="/">Home</NavLink> },
                    { title: section.label },
                ]}
            />
            <header className={styles.heading}>
                <Tag bordered={false}>Learning area</Tag>
                <Typography.Title level={1}>{section.label}</Typography.Title>
                <Typography.Paragraph>{section.description}</Typography.Paragraph>
            </header>
            <div className={styles.search}>
                <Input.Search
                    allowClear
                    aria-label={`Search ${section.label.toLowerCase()} topics`}
                    placeholder={`Search ${section.label.toLowerCase()}...`}
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                />
            </div>
            {filteredTopics.length ? (
                <Row gutter={[16, 16]}>
                    {filteredTopics.map((topic) => (
                        <Col key={topic.id} xs={24} sm={12} lg={8}>
                            <Card className={styles.card} hoverable>
                                <NavLink to={topic.path}>
                                    <Typography.Title level={4}>{topic.label}</Typography.Title>
                                    <Typography.Paragraph>
                                        {topic.description}
                                    </Typography.Paragraph>
                                    <Typography.Text code>{topic.path}</Typography.Text>
                                </NavLink>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <Empty description={`No topics match “${searchQuery}”.`} />
            )}
        </div>
    );
};

export default SectionDirectory;
