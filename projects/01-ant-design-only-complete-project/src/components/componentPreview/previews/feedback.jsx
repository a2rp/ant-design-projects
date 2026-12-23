import { useState } from "react";
import { Alert, Button, Card, Drawer, message, Modal, notification, Popconfirm, Progress, Result, Skeleton, Space, Spin, Watermark } from "antd";

const FeedbackPreview = ({ componentName }) => {
    const [open, setOpen] = useState(false);
    const [messageApi, messageContextHolder] = message.useMessage();
    const [notificationApi, notificationContextHolder] = notification.useNotification();

    switch (componentName) {
        case "Alert":
            return <Space direction="vertical" style={{ width: "100%" }}><Alert message="Changes saved" type="success" showIcon /><Alert message="Review required" description="Check the highlighted fields before continuing." type="warning" showIcon /></Space>;
        case "Drawer":
            return <><Button onClick={() => setOpen(true)}>Open details</Button><Drawer title="Project details" open={open} onClose={() => setOpen(false)}><p>Supporting content appears in a dismissible side panel.</p></Drawer></>;
        case "Message":
            return <>{messageContextHolder}<Button onClick={() => messageApi.success("Changes saved")}>Show success message</Button></>;
        case "Modal":
            return <><Button type="primary" onClick={() => setOpen(true)}>Open confirmation</Button><Modal title="Publish changes?" open={open} onCancel={() => setOpen(false)} onOk={() => setOpen(false)}>The current version will become available to your team.</Modal></>;
        case "Notification":
            return <>{notificationContextHolder}<Button onClick={() => notificationApi.info({ message: "Report ready", description: "Your report has finished generating." })}>Show notification</Button></>;
        case "Popconfirm":
            return <Popconfirm title="Remove this item?" description="This action cannot be undone." onConfirm={() => messageApi.success("Item removed")}><Button danger>Remove item</Button></Popconfirm>;
        case "Progress":
            return <Space direction="vertical" style={{ width: 240 }}><Progress percent={68} /><Progress type="circle" percent={75} /></Space>;
        case "Result":
            return <Result status="success" title="Changes saved" subTitle="The project settings are up to date." extra={<Button type="primary">Continue</Button>} />;
        case "Skeleton":
            return <Skeleton active />;
        case "Spin":
            return <Spin tip="Loading project data"><Card>Project details will appear here.</Card></Spin>;
        case "Watermark":
            return <Watermark content="ANT DESIGN"><Card>Content with a visible ownership mark.</Card></Watermark>;
        default:
            return null;
    }
};

export default FeedbackPreview;
