import { Card, Col, Divider, Flex, Layout, Row, Space, Splitter, Tag, Typography } from "antd";

const LayoutPreview = ({ componentName }) => {
    switch (componentName) {
        case "Divider":
            return <><Typography.Text>Account details</Typography.Text><Divider /><Typography.Text type="secondary">Billing preferences</Typography.Text></>;
        case "Flex":
            return <Flex gap="small" wrap><Tag>One</Tag><Tag>Two</Tag><Tag>Three</Tag></Flex>;
        case "Grid":
            return <Row gutter={[8, 8]}>{[1, 2, 3, 4].map((item) => <Col key={item} span={6}><Card size="small">Column {item}</Card></Col>)}</Row>;
        case "Layout":
            return <Layout><Layout.Header style={{ color: "white" }}>Header</Layout.Header><Layout.Content style={{ padding: 16 }}>Page content</Layout.Content><Layout.Footer>Footer</Layout.Footer></Layout>;
        case "Masonry":
            return <Space wrap align="start">{["Short card", "A taller example card with supporting details", "Another card", "Responsive content"].map((item) => <Card key={item} size="small" style={{ width: 160 }}>{item}</Card>)}</Space>;
        case "Space":
            return <Space wrap><Typography.Link href="#space-example">Related link</Typography.Link><Typography.Text>Consistent spacing</Typography.Text><Typography.Text type="secondary">Between items</Typography.Text></Space>;
        case "Splitter":
            return <Splitter style={{ height: 160 }}><Splitter.Panel>Navigation panel</Splitter.Panel><Splitter.Panel>Main content panel</Splitter.Panel></Splitter>;
        default:
            return null;
    }
};

export default LayoutPreview;
