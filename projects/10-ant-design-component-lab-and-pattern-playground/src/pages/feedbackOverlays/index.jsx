import { useRef, useState } from "react";
import { Alert, App, Button, Card, Drawer, Modal, Popconfirm, Popover, Result, Spin, Tour, Tooltip, Typography, notification } from "antd";
import { BellOutlined, DeleteOutlined, InfoCircleOutlined, SettingOutlined } from "@ant-design/icons";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const FeedbackOverlays = () => {
    const { message } = App.useApp();
    const [modalOpen, setModalOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [tourOpen, setTourOpen] = useState(false);
    const tourRef = useRef(null);
    const notify = () => notification.info({ message: "New component update", description: "The feedback API can show contextual notifications." });

    return (
        <PageShell eyebrow="COMPONENT CATEGORY" title="Feedback & Overlays" description="Give users clear status, confirmation, and contextual actions.">
            <div className={styles.grid}>
                <Card title="Messages and notifications" className={styles.wide}>
                    <div className={styles.demo}><Button.Group><Button onClick={() => message.success("Saved successfully")}>Success message</Button><Button icon={<BellOutlined />} onClick={notify}>Notification</Button><Button icon={<InfoCircleOutlined />} onClick={() => message.info("Here is some information")}>Info</Button></Button.Group></div>
                </Card>
                <Card title="Modal and drawer">
                    <Button type="primary" onClick={() => setModalOpen(true)}>Open modal</Button>{" "}<Button onClick={() => setDrawerOpen(true)}>Open drawer</Button>
                    <Modal title="Review changes" open={modalOpen} onOk={() => { setModalOpen(false); message.success("Changes approved"); }} onCancel={() => setModalOpen(false)}><Typography.Paragraph>Review this action before confirming it. Modal content can contain forms or summaries.</Typography.Paragraph></Modal>
                    <Drawer title="Quick settings" open={drawerOpen} onClose={() => setDrawerOpen(false)}><Typography.Paragraph>Drawers keep secondary workflows close without leaving the current context.</Typography.Paragraph><Button icon={<SettingOutlined />}>Save settings</Button></Drawer>
                </Card>
                <Card title="Confirm and contextual actions">
                    <Popconfirm title="Delete this item?" description="This action can be undone." onConfirm={() => message.success("Item deleted")}><Button danger icon={<DeleteOutlined />}>Delete</Button></Popconfirm>{" "}<Popover title="More details" content="Popover content is useful for short contextual help."><Button>Show popover</Button></Popover>{" "}<Tooltip title="Helpful keyboard shortcut"><Button>Hover help</Button></Tooltip>
                </Card>
                <Card title="Status states">
                    <Alert message="Everything is synced" description="The latest design tokens are available." type="success" showIcon /><div style={{ marginTop: 12 }}><Spin spinning={false} tip="Loading"><Typography.Text>Ready state with a spinner wrapper</Typography.Text></Spin></div>
                </Card>
                <Card title="Guided tour">
                    <Button ref={tourRef} type="primary" onClick={() => setTourOpen(true)}>Start component tour</Button>
                    <Tour open={tourOpen} onClose={() => setTourOpen(false)} steps={[{ title: "Feedback", description: "Use status components to keep users informed.", target: () => tourRef.current }, { title: "Actions", description: "Confirm destructive actions before they run." }]} />
                </Card>
                <Card title="Result state" className={styles.wide}><Result status="success" title="Operation complete" subTitle="Result provides a clear full-width outcome for important flows." extra={<Button type="primary">Continue</Button>} /></Card>
            </div>
        </PageShell>
    );
};

export default FeedbackOverlays;
