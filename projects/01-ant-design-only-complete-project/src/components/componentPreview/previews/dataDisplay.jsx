import { useRef, useState } from "react";
import { Avatar, Badge, Button, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List, Popover, QRCode, Segmented, Space, Statistic, Table, Tag, Timeline, Tooltip, Tour, Tree, Typography } from "antd";

const rows = [
    { key: "1", name: "Northstar", status: "Active", seats: 24 },
    { key: "2", name: "Fieldnotes", status: "Review", seats: 12 },
    { key: "3", name: "Studio North", status: "Active", seats: 8 },
];

const treeData = [
    { title: "Foundations", key: "foundations", children: [{ title: "Colors", key: "colors" }] },
    { title: "Components", key: "components", children: [{ title: "Data Display", key: "data-display" }] },
];

const DataDisplayPreview = ({ componentName }) => {
    const tourTargetRef = useRef(null);
    const [tourOpen, setTourOpen] = useState(false);

    switch (componentName) {
        case "Avatar":
            return <Space><Avatar>AR</Avatar><Avatar shape="square">DS</Avatar><Avatar.Group><Avatar>A</Avatar><Avatar>B</Avatar><Avatar>C</Avatar></Avatar.Group></Space>;
        case "Badge":
            return <Space size="large"><Badge count={5}><Avatar shape="square" /></Badge><Badge status="success" text="Complete" /></Space>;
        case "Calendar":
            return <Calendar fullscreen={false} />;
        case "Card":
            return <Card title="Project overview" extra={<Typography.Text>Details</Typography.Text>} style={{ maxWidth: 380 }}>Track project status, owners, and recent activity in one compact panel.</Card>;
        case "Carousel":
            return <Carousel arrows><div><Card>First update</Card></div><div><Card>Second update</Card></div><div><Card>Third update</Card></div></Carousel>;
        case "Collapse":
            return <Collapse items={[{ key: "1", label: "What is this pattern?", children: "Collapse reveals supporting content when a reader asks for it." }, { key: "2", label: "When should it be used?", children: "Use it for optional details that do not need to stay visible." }]} />;
        case "Descriptions":
            return <Descriptions title="Project details" items={[{ key: "name", label: "Name", children: "Northstar" }, { key: "status", label: "Status", children: <Tag>Active</Tag> }, { key: "owner", label: "Owner", children: "Design team" }]} />;
        case "Empty":
            return <Empty description="No projects match these filters" />;
        case "Image":
            return <Image width={180} height={110} preview={false} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='110'%3E%3Crect width='180' height='110' fill='%23e5e5e5'/%3E%3Ctext x='90' y='60' text-anchor='middle' font-family='sans-serif' fill='%23595959'%3EImage preview%3C/text%3E%3C/svg%3E" alt="Neutral image preview example" />;
        case "List":
        case "Listy":
            return <List bordered dataSource={rows} renderItem={(item) => <List.Item>{item.name}<Tag>{item.status}</Tag></List.Item>} />;
        case "Popover":
            return <Popover title="More details" content="Popover content stays close to its trigger."><Button>Show details</Button></Popover>;
        case "QRCode":
            return <QRCode value="https://ant.design" />;
        case "Segmented":
            return <Segmented options={["Day", "Week", "Month"]} defaultValue="Week" />;
        case "Statistic":
            return <Statistic title="Active projects" value={24} />;
        case "Table":
            return <Table size="small" pagination={false} dataSource={rows} columns={[{ title: "Project", dataIndex: "name" }, { title: "Status", dataIndex: "status", render: (value) => <Tag>{value}</Tag> }, { title: "Seats", dataIndex: "seats" }]} />;
        case "Tag":
            return <Space wrap><Tag>Planning</Tag><Tag color="processing">In progress</Tag><Tag color="success">Complete</Tag></Space>;
        case "Timeline":
            return <Timeline items={[{ children: "Project created" }, { children: "Design reviewed" }, { children: "Ready to publish" }]} />;
        case "Tooltip":
            return <Tooltip title="A short hint shown on hover or focus"><Button>Hover or focus</Button></Tooltip>;
        case "Tour":
            return <><Button ref={tourTargetRef} onClick={() => setTourOpen(true)}>Start the guided tour</Button><Tour open={tourOpen} onClose={() => setTourOpen(false)} steps={[{ title: "Project action", description: "This control starts a task in the current workspace.", target: () => tourTargetRef.current }]} /></>;
        case "Tree":
            return <Tree treeData={treeData} defaultExpandAll />;
        default:
            return null;
    }
};

export default DataDisplayPreview;
