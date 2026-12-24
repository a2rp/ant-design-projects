import { useMemo, useState } from "react";
import { Button, Card, Form, Input, Select, Space, Steps, Table, Transfer, TreeSelect, Typography } from "antd";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const permissions = ["View dashboard", "Edit components", "Manage users", "Export reports", "Publish changes"].map((title, index) => ({ key: String(index), title }));
const tree = [{ title: "Workspace", value: "workspace", children: [{ title: "Design", value: "design" }, { title: "Engineering", value: "engineering" }, { title: "Operations", value: "operations" }] }];
const tasks = [{ key: "1", task: "Document loading states", owner: "Ashish", status: "In progress" }, { key: "2", task: "Review empty states", owner: "Priya", status: "Ready" }, { key: "3", task: "Publish component notes", owner: "Jordan", status: "Blocked" }];

const Patterns = () => {
    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState([]);
    const [search, setSearch] = useState("");
    const filtered = useMemo(() => tasks.filter(({ task }) => task.toLowerCase().includes(search.toLowerCase())), [search]);
    return (
        <PageShell eyebrow="PRACTICAL PATTERNS" title="UI Patterns" description="Combine Ant Design components into workflows that feel consistent and production ready.">
            <div className={styles.grid}>
                <Card title="Multi-step workflow" className={styles.wide}>
                    <Steps current={current} items={[{ title: "Request", description: "Basic details" }, { title: "Permissions", description: "Choose access" }, { title: "Review", description: "Confirm setup" }]} />
                    <div style={{ minHeight: 120, paddingTop: 24 }}>
                        {current === 0 && <Form layout="vertical"><Form.Item label="Request name"><Input placeholder="Component audit" /></Form.Item></Form>}
                        {current === 1 && <Transfer dataSource={permissions} targetKeys={selected} onChange={setSelected} render={(item) => item.title} />}
                        {current === 2 && <Typography.Paragraph strong>Everything is ready. Review the selected permissions before submitting.</Typography.Paragraph>}
                    </div>
                    <Space><Button disabled={current === 0} onClick={() => setCurrent((value) => value - 1)}>Back</Button><Button type="primary" onClick={() => setCurrent((value) => Math.min(2, value + 1))}>{current === 2 ? "Submit request" : "Continue"}</Button></Space>
                </Card>
                <Card title="Searchable task queue" className={`${styles.wide} ${styles.table}`}>
                    <Input.Search allowClear placeholder="Search tasks" value={search} onChange={(event) => setSearch(event.target.value)} style={{ maxWidth: 320, marginBottom: 16 }} />
                    <Table size="small" pagination={false} dataSource={filtered} columns={[{ title: "Task", dataIndex: "task" }, { title: "Owner", dataIndex: "owner" }, { title: "Status", dataIndex: "status" }]} />
                </Card>
                <Card title="Permission scope">
                    <TreeSelect treeData={tree} treeCheckable showCheckedStrategy={TreeSelect.SHOW_PARENT} placeholder="Select teams or groups" style={{ width: "100%" }} />
                    <Typography.Paragraph type="secondary" style={{ marginTop: 16 }}>TreeSelect keeps hierarchical permissions compact.</Typography.Paragraph>
                </Card>
                <Card title="Responsive card pattern">
                    <Select style={{ width: "100%" }} defaultValue="desktop" options={[{ value: "desktop", label: "Desktop layout" }, { value: "tablet", label: "Tablet layout" }, { value: "mobile", label: "Mobile layout" }]} />
                    <Typography.Paragraph type="secondary">Use grid cards that collapse to one column at narrow widths.</Typography.Paragraph>
                </Card>
            </div>
        </PageShell>
    );
};

export default Patterns;
