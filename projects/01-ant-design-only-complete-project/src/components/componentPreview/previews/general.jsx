import { PlusOutlined, QuestionCircleOutlined, CheckOutlined } from "@ant-design/icons";
import { Button, FloatButton, Space, Typography } from "antd";

const GeneralPreview = ({ componentName }) => {
    switch (componentName) {
        case "Button":
            return (
                <Space wrap>
                    <Button type="primary">Save changes</Button>
                    <Button>Cancel</Button>
                    <Button type="dashed">Add item</Button>
                    <Button type="text">Learn more</Button>
                </Space>
            );
        case "FloatButton":
            return <FloatButton icon={<PlusOutlined />} tooltip="Create item" />;
        case "Icon":
            return (
                <Space>
                    <QuestionCircleOutlined aria-label="Help" />
                    <CheckOutlined aria-label="Complete" />
                    <PlusOutlined aria-label="Add" />
                    <Typography.Text>Use a familiar icon with an accessible name.</Typography.Text>
                </Space>
            );
        case "Typography":
            return (
                <Space direction="vertical">
                    <Typography.Title level={3}>Clear page hierarchy</Typography.Title>
                    <Typography.Paragraph>
                        Use semantic headings and readable text to organize content.
                    </Typography.Paragraph>
                    <Typography.Link href="https://ant.design/components/typography/">
                        Typography link
                    </Typography.Link>
                </Space>
            );
        default:
            return null;
    }
};

export default GeneralPreview;
