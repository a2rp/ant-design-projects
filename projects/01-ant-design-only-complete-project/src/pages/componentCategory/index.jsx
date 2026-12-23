import { useMemo, useState } from "react";
import { Breadcrumb, Card, Col, Empty, Input, Row, Tag, Typography } from "antd";
import { NavLink, useParams } from "react-router-dom";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const componentDirectory = siteData.navigation.find((item) => item.id === "components");

const ComponentCategoryPage = () => {
    const { category: categorySlug } = useParams();
    const [searchQuery, setSearchQuery] = useState("");
    const category = componentDirectory.children.find(
        (item) => item.path === `/components/${categorySlug}`,
    );
    const directoryItems = category ? category.children : componentDirectory.children;
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const filteredItems = useMemo(
        () =>
            directoryItems.filter((item) =>
                [item.label, item.description, item.path]
                    .join(" ")
                    .toLowerCase()
                    .includes(normalizedSearch),
            ),
        [directoryItems, normalizedSearch],
    );

    const pageTitle = category ? `${category.label} components` : "Ant Design components";
    const pageDescription = category
        ? category.description
        : "Browse the Ant Design component library by category. Each topic opens its own page with examples and practical guidance.";

    return (
        <div className={styles.page}>
            <Breadcrumb
                items={[
                    { title: <NavLink to="/">Home</NavLink> },
                    { title: <NavLink to="/components">Components</NavLink> },
                    ...(category ? [{ title: category.label }] : []),
                ]}
            />

            <header className={styles.heading}>
                <Tag bordered={false}>Ant Design library</Tag>
                <Typography.Title level={1}>{pageTitle}</Typography.Title>
                <Typography.Paragraph>{pageDescription}</Typography.Paragraph>
            </header>

            <div className={styles.search}>
                <Input.Search
                    allowClear
                    aria-label="Search component topics"
                    placeholder="Search components..."
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                />
            </div>

            {filteredItems.length > 0 ? (
                <Row gutter={[16, 16]}>
                    {filteredItems.map((item) => (
                        <Col key={item.id} xs={24} sm={12} lg={8}>
                            <Card className={styles.card} hoverable>
                                <NavLink className={styles.cardLink} to={item.path}>
                                    <Typography.Title level={4}>{item.label}</Typography.Title>
                                    <Typography.Paragraph>{item.description}</Typography.Paragraph>
                                    <Typography.Text code>{item.path}</Typography.Text>
                                </NavLink>
                            </Card>
                        </Col>
                    ))}
                </Row>
            ) : (
                <Empty description={`No components match “${searchQuery}”.`} />
            )}
        </div>
    );
};

export default ComponentCategoryPage;
